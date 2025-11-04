const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const db = require('./db');

let mainWindow;

function createWindow() {
    console.log('Creating window...');

    mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        title: 'ShopManager',
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            nodeIntegration: false,
            contextIsolation: true,
        },
        show: false,
    });

    Menu.setApplicationMenu(null);

    mainWindow.once('ready-to-show', () => {
        console.log('Window ready to show');
        mainWindow.show();
    });

    if (process.env.NODE_ENV === 'development') {
        const url = 'http://localhost:8080';
        console.log('Loading URL:', url);
        mainWindow.loadURL(url);
        //mainWindow.webContents.openDevTools();
    } else {
        const filePath = path.join(__dirname, '../../dist/renderer/index.html');
        console.log('Loading file:', filePath);
        mainWindow.loadFile(filePath);
    }

    mainWindow.on('closed', () => {
        mainWindow = null;
    });
    //mainWindow.webContents.openDevTools();
}

// ========== PRODUCT IPC HANDLERS ==========

ipcMain.handle('get-products', async () => {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM products', (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
});

ipcMain.handle('add-product', async (event, product) => {
    return new Promise((resolve, reject) => {
        const { qrcode, name, price, stock, category, expirationDate } = product;
        db.run(
            `INSERT INTO products (qrcode, name, price, stock, category, expirationDate)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [qrcode, name, price, stock, category, expirationDate],
            function (err) {
                if (err) reject(err);
                else resolve({ success: true, id: this.lastID });
            }
        );
    });
});

ipcMain.handle('update-product', async (event, product) => {
    return new Promise((resolve, reject) => {
        const { id, qrcode, name, price, stock, category, expirationDate } = product;
        db.run(
            `UPDATE products SET qrcode=?, name=?, price=?, stock=?, category=?, expirationDate=? WHERE id=?`,
            [qrcode, name, price, stock, category, expirationDate, id],
            (err) => {
                if (err) reject(err);
                else resolve({ success: true });
            }
        );
    });
});

ipcMain.handle('delete-product', async (event, id) => {
    return new Promise((resolve, reject) => {
        db.run(`DELETE FROM products WHERE id=?`, [id], (err) => {
            if (err) reject(err);
            else resolve({ success: true });
        });
    });
});

// ========== TRANSACTION IPC HANDLERS ==========

// Save transaction and update stock
ipcMain.handle('save-transaction', async (event, transaction) => {
    const { id, cart, total, status = 'completed', paymentMethod = 'cash', notes = '' } = transaction;

    return new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');

            // === If the transaction exists, update instead of inserting ===
            const finishTransaction = (transactionId) => {
                // First, remove old items if updating
                if (id) {
                    db.run(
                        `DELETE FROM transaction_items WHERE transaction_id = ?`,
                        [transactionId],
                        (err) => {
                            if (err) {
                                db.run('ROLLBACK');
                                return reject(err);
                            }
                            insertItems(transactionId);
                        }
                    );
                } else {
                    insertItems(transactionId);
                }
            };

            // Insert or update
            if (id) {
                db.run(
                    `UPDATE transactions 
                     SET total_amount = ?, status = ?, payment_method = ?, notes = ?, transaction_date = CURRENT_TIMESTAMP
                     WHERE id = ?`,
                    [total, status, paymentMethod, notes, id],
                    (err) => {
                        if (err) {
                            db.run('ROLLBACK');
                            return reject(err);
                        }
                        finishTransaction(id);
                    }
                );
            } else {
                db.run(
                    `INSERT INTO transactions (total_amount, status, payment_method, notes) 
                     VALUES (?, ?, ?, ?)`,
                    [total, status, paymentMethod, notes],
                    function (err) {
                        if (err) {
                            db.run('ROLLBACK');
                            return reject(err);
                        }
                        finishTransaction(this.lastID);
                    }
                );
            }

            // === Helper: insert cart items ===
            const insertItems = (transactionId) => {
                if (cart.length === 0) {
                    db.run('COMMIT');
                    return resolve({ success: true, transactionId });
                }

                let processed = 0;

                cart.forEach((item) => {
                    db.run(
                        `INSERT INTO transaction_items 
                         (transaction_id, product_id, product_name, category, price, quantity, subtotal)
                         VALUES (?, ?, ?, ?, ?, ?, ?)`,
                        [
                            transactionId,
                            item.id || null,
                            item.name,
                            item.category || null,
                            item.price,
                            item.quantity,
                            item.price * item.quantity,
                        ],
                        (err) => {
                            if (err) {
                                db.run('ROLLBACK');
                                return reject(err);
                            }

                            // Update product stock (if applicable)
                            if (item.id && !item.isCustom) {
                                db.run(
                                    `UPDATE products SET stock = stock - ? WHERE id = ?`,
                                    [item.quantity, item.id],
                                    (err) => {
                                        if (err) {
                                            db.run('ROLLBACK');
                                            return reject(err);
                                        }
                                        checkDone();
                                    }
                                );
                            } else {
                                checkDone();
                            }
                        }
                    );
                });

                function checkDone() {
                    processed++;
                    if (processed === cart.length) {
                        db.run('COMMIT');
                        resolve({ success: true, transactionId });
                    }
                }
            };
        });
    });
});



// Get all transactions
ipcMain.handle('get-transactions', async () => {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT * FROM transactions ORDER BY transaction_date DESC`,
            [],
            (err, rows) => {
                if (err) return reject(err);
                resolve(rows);
            }
        );
    });
});

// Get transaction by ID with items
ipcMain.handle('get-transaction-by-id', async (event, id) => {
    return new Promise((resolve, reject) => {
        db.get(
            `SELECT * FROM transactions WHERE id = ?`,
            [id],
            (err, transaction) => {
                if (err) return reject(err);
                if (!transaction) return resolve(null);

                db.all(
                    `SELECT * FROM transaction_items WHERE transaction_id = ?`,
                    [id],
                    (err, items) => {
                        if (err) return reject(err);
                        resolve({ ...transaction, items });
                    }
                );
            }
        );
    });
});

// Update transaction status
ipcMain.handle('update-transaction-status', async (event, id, status) => {
    return new Promise((resolve, reject) => {
        db.run(
            `UPDATE transactions SET status = ? WHERE id = ?`,
            [status, id],
            (err) => {
                if (err) return reject(err);
                resolve({ success: true });
            }
        );
    });
});

// ========== APP LIFECYCLE ==========

app.whenReady().then(() => {
    console.log('App is ready');
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});