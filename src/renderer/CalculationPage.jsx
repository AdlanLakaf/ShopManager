import React, { useState, useEffect } from 'react';
import './calculationPage.css';

import {IconContainer} from '../assets/components/IconContainer';
import images from '../assets/functions/imagesImporter';
import {safeAlert} from '../assets/functions/safeAlert';
import {CheckoutDialog} from '../assets/components/calculationPage/CheckoutDialog';
import {TransactionList} from '../assets/components/calculationPage/TransactionList';
import {QuickAddList} from "../assets/components/calculationPage/QuickAddList";
import {CartList} from "../assets/components/calculationPage/CartList";
import {CustomItemModel} from "../assets/components/calculationPage/CustomItemModel"
import {PageHeader} from "../assets/components/calculationPage/PageHeader";
import {SectionTitle} from "../assets/components/calculationPage/SectionTitle";
import {QrcodeSection} from "../assets/components/calculationPage/QrcodeSection";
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
                category: item.category,
                // Optional fields if you want to re-render product info
                stock: 0,
                qrcode: "",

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
                <PageHeader />

                <div className="products-section">
                    {/* Header with Cart Info and Custom Button */}
                    <SectionTitle cart={cart} setFormData={setFormData}  setShowModal={setShowModal} />

                    {/* QR Code Input */}
                    <QrcodeSection qrInput={qrInput} setQrInput={setQrInput} findProductByQR={findProductByQR} />

                    {/* Cart Items List */}
                    <CartList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} activeTransaction={activeTransaction}  />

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
                                setCart={setCart}
                                activeTransaction={activeTransaction}
                                setActiveTransaction={setActiveTransaction}
                                setProducts={setProducts}
                                loadTransactions={loadTransactions}
                                calculateTotal={calculateTotal}
                                onClose={() => setShowCheckout(false)}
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
                    <CustomItemModel setShowModal={setShowModal} setCart={setCart} setFormData={setFormData}  formData={formData} />
                )}
            </div>
        </>
    );
}

export default CalculationPage;