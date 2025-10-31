import {PrimaryButton} from "../buttons/PrimaryButton";
import images from "../../functions/imagesImporter";
import {CheckoutDialog} from "./CheckoutDialog";
import React from "react";
import {safeAlert} from "../../functions/safeAlert";

export function ActionButtonsSection({cart ,setCart ,activeTransaction ,setActiveTransaction ,showCheckout, setShowCheckout,setProducts, loadTransactions, calculateTotal}) {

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

    return (
        <div className="action-buttons">
            <PrimaryButton
                text="Checkout"
                image={images["card"]}
                color="green"
                buttonProps={{
                    onClick: handleCheckout,
                    disabled: cart.length === 0,
                }} />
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
            <PrimaryButton text="Hold Transaction" image={images["hold"]} color="orange" buttonProps={{onClick: handleHold, disabled: cart.length === 0}} />
            <PrimaryButton text="Clear" image={images["bin"]} color="red" buttonProps={{onClick: clearCart, disabled: cart.length === 0}} />

        </div>
    );
}