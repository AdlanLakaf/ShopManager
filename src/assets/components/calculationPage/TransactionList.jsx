import React,{ useState } from "react";
import { safeAlert } from "../../functions/safeAlert";
import { TransactionDetailsDialog } from "./TransactionDetailsDialog";

export function TransactionList({ transactions, setSelectedTransaction, selectedTransaction ,setActiveTransaction, setCart}) {
    const [showTransactionsDropdown, setShowTransactionsDropdown] = useState(false);

    const viewTransactionDetails = async (transactionId) => {
        try {
            const transaction = await window.api.getTransactionById(transactionId);
            if (transaction) {
                console.log("Transaction details:", transaction);
                setSelectedTransaction(transaction);
            }
        } catch (error) {
            console.error("Failed to load transaction:", error);
            safeAlert("Failed to load transaction details");
        }
    };

    const toggleDropdown = () => {
        setShowTransactionsDropdown(!showTransactionsDropdown);
    };

    const lastTransaction = transactions[0];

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

    return (
        <>
            {/* Header */}
            <div
                className="calc-row total"
                style={{ marginTop: "30px", cursor: "pointer" }}
                onClick={toggleDropdown}
                title={showTransactionsDropdown ? "Close" : "Show All Transactions"}
            >
                <span className="calc-label">
                    Recent Transactions{" "}
                    <span className="toggle-btn" >
                        {showTransactionsDropdown ? "Close" : "Show All Transactions"}
                    </span>
                </span>
            </div>

            {/* Content */}
            {showTransactionsDropdown ? (
                <div className="transactions-list">
                    {transactions.length === 0 ? (
                        <p style={{ color: "#666", padding: "10px" }}>No transactions yet</p>
                    ) : (
                        transactions.slice(0, 10).map((transaction) => (
                            <div
                                key={transaction.id}
                                className="transaction-item"
                                onClick={() => viewTransactionDetails(transaction.id)}
                            >
                                <div className="transaction-info">
                                    <div className="transaction-id">
                                        Transaction #{transaction.id}
                                    </div>
                                    <div className="transaction-date">
                                        {new Date(transaction.transaction_date).toLocaleString()}
                                    </div>
                                </div>
                                <div className="transaction-amount">
                                    {transaction.total_amount.toFixed(2)} DA
                                </div>
                                <div
                                    className={`transaction-status status-${transaction.status}`}
                                >
                                    {transaction.status}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            ) : (
                // Show only the last transaction when dropdown is closed
                lastTransaction && (
                    <div
                        className="transaction-item"
                        onClick={() => viewTransactionDetails(lastTransaction.id)}
                    >
                        <div className="transaction-info">
                            <div className="transaction-id">
                                Transaction #{lastTransaction.id}
                            </div>
                            <div className="transaction-date">
                                {new Date(lastTransaction.transaction_date).toLocaleString()}
                            </div>
                        </div>
                        <div className="transaction-amount">
                            {lastTransaction.total_amount.toFixed(2)} DA
                        </div>
                        <div className={`transaction-status status-${lastTransaction.status}`}>
                            {lastTransaction.status}
                        </div>
                    </div>
                )
            )}
            {selectedTransaction && (
                <TransactionDetailsDialog
                    transaction={selectedTransaction}
                    onClose={() => setSelectedTransaction(null)}
                    onContinue={handleContinue}
                />
            )}
        </>
    );
}
