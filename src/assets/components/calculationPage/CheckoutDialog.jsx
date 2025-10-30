import React from 'react';
import {safeAlert} from "../../functions/safeAlert";

export function CheckoutDialog({
                                   cart,
                                   setCart,
                                   activeTransaction,
                                   setActiveTransaction,
                                   setProducts,
                                   loadTransactions,
                                   calculateTotal,
                                   onClose
                               }) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let isUpdating = false;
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
            safeAlert(isUpdating ? 'Transaction updated successfully!' : 'Order confirmed! Transaction saved.');
            setCart([]);
            setActiveTransaction(null);

            // Refresh products and transactions
            const updatedProducts = await window.api.getProducts();
            setProducts(updatedProducts);
            await loadTransactions();

            onClose();

        } catch (error) {
            console.error('Transaction failed:', error);
            safeAlert('Transaction failed: ' + error.message);
        }
    };
    const handlePrint = async () => {
        try {
            const total = calculateTotal();

            const result = await window.api.saveTransaction({
                cart: cart, total: total, status: 'completed', paymentMethod: 'cash', notes: ''
            });

            console.log('Transaction saved:', result);
            window.print();
            safeAlert(isUpdating ? 'Transaction updated successfully!' : 'Order confirmed! Transaction saved.');
            setCart([]);
            setActiveTransaction(null);


            // Refresh products and transactions
            const updatedProducts = await window.api.getProducts();
            setProducts(updatedProducts);
            await loadTransactions();
            onClose();

        } catch (error) {
            console.error('Transaction failed:', error);
            safeAlert('Transaction failed: ' + error.message);
        }
    };
    return (<>
            <style>{`
            .checkout-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.6);
    z-index: 9998;
    animation: fadeIn 0.2s ease;
}

.checkout-dialog {
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: white;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    z-index: 9999;
    width: 90%;
    max-width: 500px;
    max-height: 80vh;
    display: flex;
    flex-direction: column;
    animation: slideIn 0.3s ease;
}

.checkout-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px;
    border-bottom: 1px solid #e5e7eb;
}

.checkout-title {
    margin: 0;
    font-size: 24px;
    font-weight: 700;
    color: #111;
}

.checkout-close {
    background: none;
    border: none;
    color: #9ca3af;
    cursor: pointer;
    font-size: 24px;
    padding: 4px;
    line-height: 1;
    transition: color 0.2s;
}

.checkout-close:hover {
    color: #4b5563;
}

.checkout-content {
    flex: 1;
    overflow-y: auto;
    padding: 24px;
}

.checkout-item {
    display: flex;
    justify-content: space-between;
    padding: 12px 0;
    border-bottom: 1px solid #f3f4f6;
}

.checkout-item-info {
    flex: 1;
}

.checkout-item-name {
    font-weight: 600;
    color: #111;
    margin-bottom: 4px;
}

.checkout-item-details {
    font-size: 14px;
    color: #6b7280;
}

.checkout-item-price {
    font-weight: 700;
    color: #111;
    font-size: 16px;
}

.checkout-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0 8px 0;
    margin-top: 12px;
    border-top: 2px solid #e5e7eb;
}

.checkout-total-label {
    font-size: 20px;
    font-weight: 700;
    color: #111;
}

.checkout-total-amount {
    font-size: 28px;
    font-weight: 700;
    color: #059669;
}

.checkout-actions {
    display: flex;
    gap: 12px;
    padding: 20px 24px;
    border-top: 1px solid #e5e7eb;
    background: #f9fafb;
}

.checkout-btn {
    flex: 1;
    padding: 12px 20px;
    border: none;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.checkout-btn-cancel {
    border: 2px solid #e5e7eb;
    background: white;
    color: #6b7280;
}

.checkout-btn-cancel:hover {
    background: #f3f4f6;
    border-color: #d1d5db;
}

.checkout-btn-print {
    background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    color: white;
    box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
}

.checkout-btn-print:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
}

.checkout-btn-accept {
    background: linear-gradient(135deg, #059669 0%, #047857 100%);
    color: white;
    box-shadow: 0 2px 8px rgba(5, 150, 105, 0.3);
}

.checkout-btn-accept:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(5, 150, 105, 0.4);
}

@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translate(-50%, -45%);
    }
    to {
        opacity: 1;
        transform: translate(-50%, -50%);
    }
}
            `}</style>
            {/* Backdrop */}
            <div className="checkout-backdrop" onClick={onClose}/>

            {/* Dialog */}
            <div className="checkout-dialog">
                {/* Header */}
                <div className="checkout-header">
                    <h2 className="checkout-title">Order Summary</h2>
                    <button className="checkout-close" onClick={onClose}>×</button>
                </div>

                {/* Products List */}
                <div className="checkout-content">
                    {cart.map((item, index) => (<div key={index} className="checkout-item">
                            <div className="checkout-item-info">
                                <div className="checkout-item-name">{item.name}</div>
                                <div className="checkout-item-details">
                                    ${item.price.toFixed(2)} × {item.quantity}
                                </div>
                            </div>
                            <div className="checkout-item-price">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>))}

                    {/* Total */}
                    <div className="checkout-total">
                        <div className="checkout-total-label">Total</div>
                        <div className="checkout-total-amount">
                            ${total.toFixed(2)}
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="checkout-actions">
                    <button className="checkout-btn checkout-btn-cancel" onClick={onClose}>
                        Cancel
                    </button>

                    <button
                        className="checkout-btn checkout-btn-print"
                        onClick={handlePrint}
                    >
                        Accept & Print
                    </button>

                    <button
                        className="checkout-btn checkout-btn-accept"
                        onClick={handleAccept}
                    >
                        Accept
                    </button>
                </div>
            </div>
        </>);
}