import React from 'react';
export function CheckoutDialog({ cart, onClose, onAccept, onPrint }) {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <>
            {/* Backdrop */}
            <div className="checkout-backdrop" onClick={onClose} />

            {/* Dialog */}
            <div className="checkout-dialog">
                {/* Header */}
                <div className="checkout-header">
                    <h2 className="checkout-title">Order Summary</h2>
                    <button className="checkout-close" onClick={onClose}>×</button>
                </div>

                {/* Products List */}
                <div className="checkout-content">
                    {cart.map((item, index) => (
                        <div key={index} className="checkout-item">
                            <div className="checkout-item-info">
                                <div className="checkout-item-name">{item.name}</div>
                                <div className="checkout-item-details">
                                    ${item.price.toFixed(2)} × {item.quantity}
                                </div>
                            </div>
                            <div className="checkout-item-price">
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))}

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
                        onClick={() => {
                            onPrint();
                            onClose();
                        }}
                    >
                        Accept & Print
                    </button>

                    <button
                        className="checkout-btn checkout-btn-accept"
                        onClick={() => {
                            onAccept();
                            onClose();
                        }}
                    >
                        Accept
                    </button>
                </div>
            </div>
        </>
    );
}