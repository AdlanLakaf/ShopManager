import {IconContainer} from "../IconContainer";
import images from "../../functions/imagesImporter";
import React from "react";

export function SectionTitle({cart, setFormData, setShowModal}) {
    const handleAddClick = () => {
        setFormData({
            name: '',
            price: '',
            quantity: '1'
        });
        setShowModal(true);
    };

    return (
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
                <div style={{display: "flex", alignItems: "center", fontSize: "1.2rem", fontWeight: "bold",justifyContent: "center", gap: "12px"}}>
                    <IconContainer url={images["add"]} size="20px" />
                    <span>Custom Item</span>
                </div>
            </button>
        </div>
    );
}