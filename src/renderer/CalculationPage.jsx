import React, { useState, useEffect } from 'react';
import './calculationPage.css';
import {IconContainer} from '../assets/components/IconContainer';
import images from '../assets/functions/imagesImporter';
import {safeAlert} from '../assets/functions/safeAlert';
import {CheckoutDialog} from '../assets/components/CheckoutDialog';
import {TransactionList} from '../assets/components/TransactionList';
import {QuickAddList} from "../assets/components/QuickAddList";

function CalculationPage() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [qrInput, setQrInput] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showCheckout, setShowCheckout] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [activeTransaction, setActiveTransaction] = useState(null);
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        quantity: '1'
    });

    // Load products on mount
    useEffect(() => {
        if (window.api && window.api.getProducts) {
            window.api.getProducts()
                .then(setProducts)
                .catch(err => {
                    console.error('Failed to load products:', err);
                    setProducts([]);
                });
        }
    }, []);

    // Load transactions on mount
    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            const txns = await window.api.getTransactions();
            setTransactions(txns);
        } catch (error) {
            console.error('Failed to load transactions:', error);
        }
    };

    // QR Scanner - listen for keyboard input
    useEffect(() => {
        let buffer = '';
        let timeout = null;

        const handleKeyPress = (e) => {
            if (showModal || e.target.tagName === 'INPUT') {
                return;
            }

            clearTimeout(timeout);

            if (e.key === 'Enter') {
                if (buffer.length > 0) {
                    console.log('Scanned:', buffer);
                    findProductByQR(buffer);
                    buffer = '';
                }
            } else if (e.key.length === 1) {
                buffer += e.key;

                timeout = setTimeout(() => {
                    if (buffer.length > 0) {
                        console.log('Auto-search:', buffer);
                        findProductByQR(buffer);
                        buffer = '';
                    }
                }, 100);
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            clearTimeout(timeout);
        };
    }, [products, showModal]);

    const addToCart = (product) => {
        if (!product || !product.id) {
            console.error('Invalid product:', product);
            return;
        }

        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);

            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });
    };

    const removeFromCart = (id) => {
        setCart(prevCart => prevCart.filter(item => item.id !== id));
    };

    const updateQuantity = (id, newQuantity) => {
        const quantity = parseInt(newQuantity);

        if (isNaN(quantity) || quantity < 1) {
            removeFromCart(id);
            return;
        }

        setCart(prevCart =>
            prevCart.map(item =>
                item.id === id
                    ? { ...item, quantity: quantity }
                    : item
            )
        );
    };

    const findProductByQR = (qrCode) => {
        if (!qrCode || qrCode.trim() === '') {
            return;
        }

        const product = products.find(p =>
            p.qrcode && p.qrcode.toString() === qrCode.toString()
        );

        if (product) {
            addToCart(product);
            setQrInput('');
        } else {
            safeAlert(`Product with QR code "${qrCode}" not found`);
            setQrInput('');
        }
    };

    const handleQRSubmit = () => {
        if (qrInput.trim()) {
            findProductByQR(qrInput.trim());
        }
    };

    const handleQRKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleQRSubmit();
        }
    };

    const handleAddClick = () => {
        setFormData({
            name: '',
            price: '',
            quantity: '1'
        });
        setShowModal(true);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.quantity) {
            safeAlert('Please fill in all fields');
            return;
        }

        const customItem = {
            id: `custom_${Date.now()}`,
            name: formData.name,
            price: parseFloat(formData.price),
            quantity: parseInt(formData.quantity),
            isCustom: true
        };

        setCart(prevCart => [...prevCart, customItem]);
        setShowModal(false);
    };
    const handleHold = async () => {
        try {
            const total = calculateTotal();
            const isUpdating = !!activeTransaction;

            const result = await window.api.saveTransaction({
                id: isUpdating ? activeTransaction.id : undefined,
                cart: cart,
                total: total,
                status: 'on_hold',
                paymentMethod: 'pending',
                notes: 'Transaction on hold'
            });

            console.log('Transaction saved on hold:', result);
            safeAlert(`Transaction ${isUpdating ? "Updated" : "Saved"} on hold!`);
            setCart([]);
            await loadTransactions();

        } catch (error) {
            console.error('Failed to hold transaction:', error);
            safeAlert('Failed to hold transaction: ' + error.message);
        }
    };
    const clearCart = () => {
        if (cart.length === 0) {
            return;
        }

        if (window.confirm('Clear entire cart?')) {
            console.log(cart);
            setCart([]);
            setActiveTransaction(null);
        }
    };

    const handleCheckout = () => {
        if (cart.length === 0) {
            safeAlert('Your cart is empty!');
            return;
        }
        setShowCheckout(true);
    };

    const handleAccept = async () => {
        try {
            const total = calculateTotal();
            const isUpdating = !!activeTransaction;

            const result = await window.api.saveTransaction({
                id: isUpdating ? activeTransaction.id : undefined,
                cart: cart,
                total: total,
                status: 'completed',
                paymentMethod: 'cash',
                notes: ''
            });

            console.log('Transaction saved:', result);
            safeAlert(isUpdating
                ? 'Transaction updated successfully!'
                : 'Order confirmed! Transaction saved.');
            setCart([]);
            setActiveTransaction(null);

            // Refresh products and transactions
            const updatedProducts = await window.api.getProducts();
            setProducts(updatedProducts);
            await loadTransactions();

        } catch (error) {
            console.error('Transaction failed:', error);
            safeAlert('Transaction failed: ' + error.message);
        }
    };

    const handlePrint = async () => {
        try {
            const total = calculateTotal();

            const result = await window.api.saveTransaction({
                cart: cart,
                total: total,
                status: 'completed',
                paymentMethod: 'cash',
                notes: ''
            });

            console.log('Transaction saved:', result);
            window.print();
            safeAlert(isUpdating
                ? 'Transaction updated successfully!'
                : 'Order confirmed! Transaction saved.');
            setCart([]);
            setActiveTransaction(null);


            // Refresh products and transactions
            const updatedProducts = await window.api.getProducts();
            setProducts(updatedProducts);
            await loadTransactions();

        } catch (error) {
            console.error('Transaction failed:', error);
            safeAlert('Transaction failed: ' + error.message);
        }
    };
    const handleContinue = async () => {
        if (!selectedTransaction) {
            safeAlert("No transaction selected.");
            return;
        }

        try {
            // Fetch full transaction details by ID
            const fullTransaction = await window.api.getTransactionById(selectedTransaction.id);

            if (!fullTransaction || !fullTransaction.items) {
                safeAlert("Transaction data not found.");
                return;
            }

            // Convert transaction items to cart format
            const restoredCart = fullTransaction.items.map(item => ({
                id: item.product_id,
                name: item.product_name,
                price: item.price,
                quantity: item.quantity,
                // Optional fields if you want to re-render product info
                stock: 0,
                qrcode: "",
                category: "",
            }));

            // Restore the cart
            setCart(restoredCart);
            setActiveTransaction(fullTransaction);
            safeAlert(`Loaded Transaction #${fullTransaction.id} into cart.`);
            setSelectedTransaction(null);
        } catch (error) {
            console.error("Failed to load transaction for continue:", error);
            safeAlert("Failed to load transaction details.");
        }
    };
    const calculateTotal = () => {
        return cart.reduce((sum, item) => {
            const itemTotal = (item.price || 0) * (item.quantity || 0);
            return sum + itemTotal;
        }, 0);
    };

    const total = calculateTotal();

    return (
        <>
            <div className="cart-container">
                <div className="header" style={{margin: "30 auto"}}>
                    <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.8rem", fontWeight: "bold" , color: "black" , gap: "16px"}}>
                        <IconContainer url={images["shoppingCart"]} size="70px" />
                        <span>Shopping Cart Calculator</span>
                    </div>
                    <p>Add products and see real-time calculations</p>
                </div>

                <div className="products-section">
                    {/* Header with Cart Info and Custom Button */}
                    <div className="section-title">
                        <div className="inline">
                            <div className="inline-flex">
                                <IconContainer url={images["handCart"]} size="70px" />
                                <h2>Your Cart</h2>
                            </div>
                            {cart.length > 0 && (
                                <span className="item-count">{cart.length} items</span>
                            )}
                        </div>
                        <button className="btn btn-custom" onClick={handleAddClick}>
                            <div style={{display: "flex", alignItems: "center", fontSize: "1.2rem", fontWeight: "bold", gap: "12px"}}>
                                <IconContainer url={images["add"]} size="30px" />
                                <span>Custom Item</span>
                            </div>
                        </button>
                    </div>

                    {/* QR Code Input */}
                    <div className="calc-row total">
                        <span className="calc-label">QR Code Scanner:</span>
                    </div>
                    <div className="settings-input">
                        <input
                            type="text"
                            value={qrInput}
                            onChange={(e) => setQrInput(e.target.value)}
                            onKeyDown={handleQRKeyDown}
                            placeholder="Scan or enter QR code"
                            autoComplete="off"
                        />
                        <button className="btn" onClick={handleQRSubmit}>
                            Add
                        </button>
                    </div>

                    {/* Cart Items List */}
                    {cart.length > 0 && (
                        <div className="calc-row total">
                            <span className="calc-label">Items:</span>
                            {activeTransaction && <span className="item-count">Transaction #{activeTransaction.id}</span>}
                        </div>
                    )}

                    <div className="cart-items">
                        {cart.length === 0 ? (
                            <div className="empty-cart">
                                <IconContainer url={images["emptyCart"]} size="70px" other={{margin: "0 auto"}}/>
                                <p>Your cart is empty</p>
                                <p style={{ fontSize: '0.85rem', marginTop: '8px' }}>
                                    Scan a QR code, click a product, or add a custom item
                                </p>
                            </div>
                        ) : (
                            cart.map((item, index) => (
                                <div key={item.id || index} className="cart-item">
                                    <div className="cart-item-icon">
                                        {item.image || '📦'}
                                    </div>
                                    <div className="cart-item-details">
                                        <div className="cart-item-name">
                                            {item.name}
                                            {item.isCustom && (
                                                <span style={{
                                                    fontSize: '0.75rem',
                                                    color: '#6b7280',
                                                    marginLeft: '8px'
                                                }}>
                                                    (Custom)
                                                </span>
                                            )}
                                        </div>
                                        <div className="cart-item-price">
                                            ${item.price.toFixed(2)} × {item.quantity} = ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                    <div className="cart-item-controls">
                                        <input
                                            type="number"
                                            className="qty-input"
                                            value={item.quantity}
                                            onChange={(e) => updateQuantity(item.id, e.target.value)}
                                            min="1"
                                        />
                                        <button
                                            className="remove-btn"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            ✕
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Available Products Grid */}
                    {products.length > 0 && (
                        <QuickAddList addToCart={addToCart} products={products} />
                    )}

                    {/* Recent Transactions Section */}
                    {transactions.length > 0 && (
                        <TransactionList
                            transactions={transactions}
                            selectedTransaction={selectedTransaction}
                            setSelectedTransaction={setSelectedTransaction}
                            handleContinue={handleContinue}
                        />
                    )}

                    {/* Total and Actions */}
                    <div className="calc-row total" style={{ marginTop: '30px' }}>
                        <span className="calc-label">Total:</span>
                        <span className="calc-value">${total.toFixed(2)}</span>
                    </div>

                    <div className="action-buttons">
                        <button
                            className="btn btn-checkout"
                            onClick={handleCheckout}
                            disabled={cart.length === 0}
                        >
                            <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.0rem", fontWeight: "bold", gap: "12px"}}>
                                <IconContainer url={images["card"]} size="25px" />
                                <span>Checkout</span>
                            </div>
                        </button>
                        {showCheckout && (
                            <CheckoutDialog
                                cart={cart}
                                onClose={() => setShowCheckout(false)}
                                onAccept={handleAccept}
                                onPrint={handlePrint}
                            />
                        )}

                        <button
                            className="btn btn-hold"
                            onClick={handleHold}
                            disabled={cart.length === 0}
                        >
                            <div style={{display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.0rem", fontWeight: "bold", gap: "12px"}}>
                                <IconContainer url={images["hold"]} size="25px" />
                                <span>Hold Transaction</span>
                            </div>
                        </button>

                        <button
                            className="btn btn-clear"
                            onClick={clearCart}
                            disabled={cart.length === 0}
                        >
                            <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.0rem", fontWeight: "bold", gap: "12px" }}>
                                <IconContainer url={images["bin"]} size="25px" />
                                <span>Clear</span>
                            </div>
                        </button>

                    </div>
                </div>

                {/* Custom Item Modal */}
                {showModal && (
                    <div className="modal-overlay" onClick={() => setShowModal(false)}>
                        <div className="modal" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <div style={{display: "flex", alignItems: "center", fontSize: "1.4rem", fontWeight: "bold" ,gap: "12px"}}>
                                    <IconContainer url={images["add"]} size="30px" />
                                    <span>Add Custom Item</span>
                                </div>
                                <p>Enter item details manually</p>
                            </div>

                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label>Product Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter product name"
                                        required
                                        autoFocus
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Price ($) *</label>
                                    <input
                                        type="number"
                                        name="price"
                                        value={formData.price}
                                        onChange={handleChange}
                                        placeholder="0.00"
                                        step="0.01"
                                        min="0"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Quantity *</label>
                                    <input
                                        type="number"
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        placeholder="1"
                                        min="1"
                                        required
                                    />
                                </div>

                                <div className="form-actions">
                                    <button type="submit" className="btn btn-primary">
                                        <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.2rem", fontWeight: "bold", gap: "12px" }}>
                                            <IconContainer url={images["add"]} size="20px" />
                                            <span>Add to Cart</span>
                                        </div>
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => setShowModal(false)}
                                    >
                                        <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.2rem", fontWeight: "bold", gap: "12px" }}>
                                            <IconContainer url={images["cancel"]} size="20px" />
                                            <span>Cancel</span>
                                        </div>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

export default CalculationPage;