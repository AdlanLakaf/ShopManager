import {IconContainer} from "../IconContainer";
import images from "../../functions/imagesImporter";
import React from "react";

export function CartList({cart, updateQuantity, removeFromCart, activeTransaction}) {
    const categoryImages = {
        Milk: "dairyProducts",
        Bread: "bread",
        Rice: "wheat",
        Sauces: "sauces",
        Snacks: "cookie",
        Drinks: "softDrink",
        Frozen: "frozen",
        Cleaning: "cleaning",
        Personal: "padlock",
        Pet: "pets",
        Fruits: "apple",
        Meat: "meat",
        Fish: "fish",
        Default: "box"
    };
    const handleQuantityChange = (id, value) => {
        clearTimeout(window.quantityTimer);
        window.quantityTimer = setTimeout(() => updateQuantity(id, value), 300);
    };
    return (
        <>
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
                        <p style={{fontSize: '0.85rem', marginTop: '8px'}}>
                            Scan a QR code, click a product, or add a custom item
                        </p>
                    </div>
                ) : (
                    cart.map((item, index) => (
                        <div key={item.id || index} className="cart-item">
                            <IconContainer
                                size="40px"
                                url={images[categoryImages[item.category] || categoryImages.Default]}
                            />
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
                                    {item.price.toFixed(2)} × {item.quantity} DA =
                                    {(item.price * item.quantity).toFixed(2)} DA
                                </div>
                            </div>
                            <div className="cart-item-controls">
                                <input
                                    type="number"
                                    className="qty-input"
                                    onWheel={(e) => e.target.blur()}
                                    value={item.quantity}
                                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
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
        </>
    )
}