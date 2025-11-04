import React, {useState, useEffect, useMemo, useCallback} from 'react';
import './calculationPage.css';
import {useCart} from '../assets/hooks/context/CartContext';
import {safeAlert} from '../assets/functions/safeAlert';
import {TransactionList} from '../assets/components/calculationPage/TransactionList';
import {QuickAddList} from "../assets/components/calculationPage/QuickAddList";
import {CartList} from "../assets/components/calculationPage/CartList";
import {CustomItemModel} from "../assets/components/calculationPage/CustomItemModel"
import {PageHeader} from "../assets/components/calculationPage/PageHeader";
import {SectionTitle} from "../assets/components/calculationPage/SectionTitle";
import {QrcodeSection} from "../assets/components/calculationPage/QrcodeSection";
import {TotalSection} from "../assets/components/calculationPage/TotalSection";
import {ActionButtonsSection} from "../assets/components/calculationPage/ActionButtonsSection";
function CalculationPage() {
    const [products, setProducts] = useState([]);
    const {cart, setCart} = useCart();
    const [qrInput, setQrInput] = useState('');
    const [showModal, setShowModal] = useState(false);
    const [showCheckout, setShowCheckout] = useState(false);
    const [transactions, setTransactions] = useState([]);
    const [activeTransaction, setActiveTransaction] = useState(null);
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [deleteDialog, setDeleteDialog] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        quantity: '1'
    });

    const loadTransactions = async () => {
        try {
            const txns = await window.api.getTransactions();
            setTransactions(txns);
        } catch (error) {
            console.error('Failed to load transactions:', error);
        }
    };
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



    // QR Scanner - listen for keyboard input
    useEffect(() => {
        let buffer = '';
        let timeoutId;

        const handleKeyPress = (e) => {
            if (showModal || e.target.tagName === 'INPUT') return;

            clearTimeout(timeoutId);
            if (e.key === 'Enter') {
                if (buffer) {
                    findProductByQR(buffer);
                    buffer = '';
                }
            } else if (e.key.length === 1) {
                buffer += e.key;
                timeoutId = setTimeout(() => {
                    if (buffer) {
                        findProductByQR(buffer);
                        buffer = '';
                    }
                }, 100);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            clearTimeout(timeoutId);
        };
    }, [products, showModal]);


    const addToCart = useCallback((product) => {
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
    }, []);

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
        const cleanQR = qrCode?.toString().trim().toLowerCase();
        if (!cleanQR) return;

        const product = products.find(
            p => p.qrcode?.toString().trim().toLowerCase() === cleanQR
        );

        if (product) addToCart(product);
        else safeAlert(`Product with QR code "${qrCode}" not found`);

        setQrInput('');
    };


    const calculateTotal = () => {
        return cart.reduce((sum, item) => {
            const itemTotal = (item.price || 0) * (item.quantity || 0);
            return sum + itemTotal;
        }, 0);
    };

    const total = useMemo(() => {
        return cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 0), 0);
    }, [cart]);


    return (
        <>
            <div className="cart-container">
                {/* 🧾 HEADER */}
                <PageHeader />

                <div className="products-section">

                    {/* 🛍️ PRODUCTS & CART */}
                    <SectionTitle cart={cart} setFormData={setFormData}  setShowModal={setShowModal} />
                    <QrcodeSection qrInput={qrInput} setQrInput={setQrInput} findProductByQR={findProductByQR} />
                    <CartList cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} activeTransaction={activeTransaction}  />

                    {/* ⚡ QUICK ADD */}
                    {products.length > 0 && (
                        <QuickAddList addToCart={addToCart} products={products} />
                    )}

                    {/* 💰 TRANSACTIONS */}
                    {transactions.length > 0 && (
                        <TransactionList
                            transactions={transactions}
                            selectedTransaction={selectedTransaction}
                            setSelectedTransaction={setSelectedTransaction}
                            setCart={setCart}
                            setActiveTransaction={setActiveTransaction}
                        />
                    )}

                    {/* 🧮 TOTAL & ACTIONS */}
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
                        calculateTotal={calculateTotal}
                        isOpen={deleteDialog}
                        setIsOpen={setDeleteDialog}
                    />
                </div>

                {/* ✨ MODAL */}
                {showModal && (
                    <CustomItemModel setShowModal={setShowModal} setCart={setCart} setFormData={setFormData}  formData={formData} />
                )}
            </div>
        </>
    );
}

export default CalculationPage;