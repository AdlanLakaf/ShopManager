import React from "react";
import { IconContainer } from "../IconContainer";
import images from "../../functions/imagesImporter";
import "../../styles/SectionTitle.css";
export function SectionTitle({ cart = [], setFormData, setShowModal }) {
    const handleAddClick = () => {
        setFormData({ name: "", price: "", quantity: "1" });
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

            <button
                className="btn btn-custom section-title__button centered"
                onClick={handleAddClick}
                aria-label="Add custom item"
            >
                <IconContainer url={images.add} size="20px" />
                <span>Custom Item</span>
            </button>
        </div>
    );
}
