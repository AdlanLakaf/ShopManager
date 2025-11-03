import React, {useState} from 'react';
import { IconContainer } from '../IconContainer';
import {SecondaryButton} from "../buttons/SecondaryButton";
import {PrimaryButton} from "../buttons/PrimaryButton";
import {CustomCategorySelect} from "./CustomCategorySelect";

const CATEGORIES = [
    { value: 'Milk', label: 'Milk & Eggs' },
    { value: 'Bread', label: 'Bread & Bakery' },
    { value: 'Rice', label: 'Rice & Pasta' },
    { value: 'Sauces', label: 'Sauces & Spices' },
    { value: 'Snacks', label: 'Snacks & Sweets' },
    { value: 'Drinks', label: 'Drinks' },
    { value: 'Frozen', label: 'Frozen Food' },
    { value: 'Cleaning', label: 'Cleaning Items' },
    { value: 'Personal', label: 'Personal Care' },
    { value: 'Pet', label: 'Pet Food' },
    { value: 'Fruits', label: 'Fruits & Vegetables' },
    { value: 'Meat', label: 'Meat & Chicken' },
    { value: 'Fish', label: 'Fish & Seafood' },
];

export function ProductModal({
                                 isOpen,
                                 onClose,
                                 onSubmit,
                                 formData,
                                 setFormData,
                                 onChange,
                                 isEditing,
                                 images,
                                 CATEGORY_IMAGES,

                                 categories,
                             }) {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <div style={{ display: "flex", alignItems: "center", fontSize: "1.7rem", fontWeight: "bold" }}>
                        {isEditing ? (
                            <div className="inline-flex">
                                <IconContainer url={images["edit"]} size="30px" />
                                <span>Edit an Existing Item</span>
                            </div>
                        ) : (
                            <div className="inline-flex">
                                <IconContainer url={images["add"]} size="30px" />
                                <span>Add a new Item</span>
                            </div>
                        )}
                    </div>
                    <p>
                        {isEditing ? 'Update product details' : 'Fill in the product information'}
                    </p>
                </div>

                <form onSubmit={onSubmit}>
                    <FormField
                        label="Product QR code *"
                        name="qrcode"
                        type="text"
                        value={formData.qrcode}
                        onChange={onChange}
                        placeholder="Enter product QR code"
                        required
                    />

                    <FormField
                        label="Product Name *"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={onChange}
                        placeholder="Enter product name"
                        required
                    />

                    <div className="form-group">
                        <label>Category *</label>
                        <CustomCategorySelect
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            categories={categories}
                            images={images}
                            categoryImages={CATEGORY_IMAGES}
                        />
                    </div>

                    <FormField
                        label="Price (DZD) *"
                        name="price"
                        type="number"
                        value={formData.price}
                        onChange={onChange}
                        placeholder="0.00"
                        step="1"
                        min="0"
                        required
                    />

                    <FormField
                        label="Stock Quantity *"
                        name="stock"
                        type="number"

                        value={formData.stock}
                        onChange={onChange}
                        placeholder="0"
                        min="0"
                        required
                    />

                    <FormField
                        label="Expiration Date *"
                        name="expirationDate"
                        type="date"
                        value={formData.expirationDate}
                        onChange={onChange}
                        required
                    />

                    <div className="form-actions">
                        <PrimaryButton text={isEditing? "Edit" : "Add" } buttonProps={{ type: "submit" }} />
                        <SecondaryButton text="Cancel" buttonProps={{ onClick: onClose }} />
                    </div>
                </form>
            </div>
        </div>
    );
}

function FormField({ label, name, type, value, onChange, placeholder, required, step, min }) {
    return (
        <div className="form-group">
            <label>{label}</label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                step={step}
                min={min}
                {...(type === 'number' ? { onWheel: (e) => e.target.blur() } : {})}
            />
        </div>
    );
}