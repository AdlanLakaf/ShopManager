import {IconContainer} from "../IconContainer";
import images from "../../functions/imagesImporter";
import React  from "react";
import {safeAlert} from "../../functions/safeAlert";
import {PrimaryButton} from "../buttons/PrimaryButton";
import {SecondaryButton} from "../buttons/SecondaryButton";
export function CustomItemModel({setShowModal, setCart , setFormData, formData}) {

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.price || !formData.quantity) {
            safeAlert('Please fill in all fields');
            return;
        }

        const customItem = {
            id: `custom_${Date.now()}`,
            name: formData.name,
            price: parseFloat(formData.price),
            quantity: parseInt(formData.quantity),
            isCustom: true
        };

        setCart(prevCart => [...prevCart, customItem]);
        setShowModal(false);
    };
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
                            onWheel={(e) => e.target.blur()}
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
                            onWheel={(e) => e.target.blur()}
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="1"
                            min="1"
                            required
                        />
                    </div>

                    <div className="form-actions">
                        <PrimaryButton text="Add to Cart" buttonProps={{ type: "submit" }} />
                        <SecondaryButton
                            text="Cancel"
                            buttonProps={{
                                onClick: () => setShowModal(false),
                                type: "button",
                            }}
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}