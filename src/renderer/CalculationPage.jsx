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
import {TotalSection} from "../assets/components/calculationPage/TotalSection";
import {PrimaryButton} from "../assets/components/buttons/PrimaryButton";
import {ActionButtonsSection} from "../assets/components/calculationPage/ActionButtonsSection";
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
    const loadTransactions = async () => {
        try {
            const txns = await window.api.getTransactions();
            setTransactions(txns);
        } catch (error) {
            console.error('Failed to load transactions:', error);
        }
    };
    // Load transactions on mount
    useEffect(() => {
        loadTransactions();
    }, []);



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
                            setCart={setCart}
                            setActiveTransaction={setActiveTransaction}
                        />
                    )}

                    {/* Total and Actions */}
                    <TotalSection total={total} />
                    <ActionButtonsSection
                        cart={cart}
                        setCart={setCart}
                        setActiveTransaction={setActiveTransaction}
                        activeTransaction={activeTransaction}
                        setShowCheckout={setShowCheckout}
                        showCheckout={showCheckout}
                        setProducts={setProducts}
                        loadTransactions={loadTransactions}
                        calculateTotal={calculateTotal} />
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