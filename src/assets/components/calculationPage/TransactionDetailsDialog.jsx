import React from 'react';

export function TransactionDetailsDialog({ transaction, onClose, onContinue }) {
    if (!transaction) return null;

    return (
        <>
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

        .transaction-info-row {
          display: flex;
          justify-content: space-between;
          padding: 12px 0;
          border-bottom: 1px solid #f3f4f6;
        }

        .transaction-info-label {
          font-weight: 600;
          color: #6b7280;
          font-size: 14px;
        }

        .transaction-info-value {
          font-weight: 600;
          color: #111;
          font-size: 14px;
        }

        .transaction-status-badge {
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
          text-transform: capitalize;
        }

        .badge-completed {
          background: #d1fae5;
          color: #065f46;
        }

        .badge-on_hold {
          background: #fef3c7;
          color: #92400e;
        }

        .badge-cancelled {
          background: #fee2e2;
          color: #991b1b;
        }

        .transaction-items-title {
          font-size: 18px;
          font-weight: 700;
          color: #111;
          margin: 20px 0 12px 0;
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
   
          border-color: #d1d5db;
        }
        
        
        button.cancel-btn:hover {
          
           transform: scale(1.03);
        }
        
        .checkout-btn-accept {
          background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
          color: white;
          box-shadow: 0 2px 8px rgba(59, 130, 246, 0.3);
        }

        .checkout-btn-accept:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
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
            <div className="checkout-backdrop" onClick={onClose} />

            {/* Dialog */}
            <div className="checkout-dialog">
                {/* Header */}
                <div className="checkout-header">
                    <h2 className="checkout-title">Transaction #{transaction.id}</h2>
                    <button className="checkout-close" onClick={onClose}>×</button>
                </div>

                {/* Content */}
                <div className="checkout-content">
                    {/* Transaction Info */}
                    <div className="transaction-info-row">
                        <span className="transaction-info-label">Date:</span>
                        <span className="transaction-info-value">
                            {new Date(transaction.transaction_date).toLocaleString()}
                        </span>
                    </div>

                    <div className="transaction-info-row">
                        <span className="transaction-info-label">Status:</span>
                        <span className={`transaction-status-badge badge-${transaction.status}`}>
                            {transaction.status}
                        </span>
                    </div>

                    <div className="transaction-info-row">
                        <span className="transaction-info-label">Payment Method:</span>
                        <span className="transaction-info-value">{transaction.payment_method}</span>
                    </div>

                    {/* Items */}
                    <h3 className="transaction-items-title">Items</h3>
                    {transaction.items && transaction.items.map((item, index) => (
                        <div key={index} className="checkout-item">
                            <div className="checkout-item-info">
                                <div className="checkout-item-name">{item.product_name}</div>
                                <div className="checkout-item-details">
                                    {item.price.toFixed(2)} DA × {item.quantity}
                                </div>
                            </div>
                            <div className="checkout-item-price">
                                {item.subtotal.toFixed(2)} DA
                            </div>
                        </div>
                    ))}

                    {/* Total */}
                    <div className="checkout-total">
                        <div className="checkout-total-label">Total</div>
                        <div className="checkout-total-amount">
                            {transaction.total_amount.toFixed(2)} DA
                        </div>
                    </div>

                    {transaction.notes && (
                        <div className="transaction-info-row" style={{ marginTop: '16px' }}>
                            <span className="transaction-info-label">Notes:</span>
                            <span className="transaction-info-value">{transaction.notes}</span>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="checkout-actions">
                    <button className="checkout-btn cancel-btn" onClick={onClose}>
                        Close
                    </button>
                    <button className="checkout-btn checkout-btn-accept" onClick={onContinue}>
                        Continue
                    </button>
                </div>
            </div>
        </>
    );
}