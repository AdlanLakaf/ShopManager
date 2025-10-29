const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
    // Product APIs
    getProducts: () => ipcRenderer.invoke('get-products'),
    addProduct: (product) => ipcRenderer.invoke('add-product', product),
    updateProduct: (product) => ipcRenderer.invoke('update-product', product),
    deleteProduct: (id) => ipcRenderer.invoke('delete-product', id),

    // Transaction APIs
    saveTransaction: (transaction) => ipcRenderer.invoke('save-transaction', transaction),
    getTransactions: () => ipcRenderer.invoke('get-transactions'),
    getTransactionById: (id) => ipcRenderer.invoke('get-transaction-by-id', id),
    updateTransactionStatus: (id, status) => ipcRenderer.invoke('update-transaction-status', id, status),
});