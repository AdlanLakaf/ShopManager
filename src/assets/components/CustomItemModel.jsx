import {IconContainer} from "./IconContainer";
import images from "../functions/imagesImporter";
import React from "react";
export function CustomItemModel({setShowModal,handleSubmit,handleChange}) {
    return (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div style={{display: "flex", alignItems: "center", fontSize: "1.4rem", fontWeight: "bold" ,gap: "12px"}}>
                        <IconContainer url={images["add"]} size="30px" />
                        <span>Add Custom Item</span>
                    </div>
                    <p>Enter item details manually</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Product Name *</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Enter product name"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label>Price ($) *</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            placeholder="0.00"
                            step="0.01"
                            min="0"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Quantity *</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="1"
                            min="1"
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <button
                            type="submit"
                            className="checkout-btn checkout-btn-accept"
                        >Add to Cart
                        </button>
                        <button
                            type="button"
                            className="checkout-btn checkout-btn-cancel"
                            onClick={() => setShowModal(false)}
                        >Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}