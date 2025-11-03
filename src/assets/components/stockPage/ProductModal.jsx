import React from 'react';
import { IconContainer } from '../IconContainer';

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
                                 onChange,
                                 isEditing,
                                 images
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
                        <select
                            name="category"
                            value={formData.category}
                            onChange={onChange}
                            required
                        >
                            <option value="">Select a category</option>
                            {CATEGORIES.map(cat => (
                                <option key={cat.value} value={cat.value}>
                                    {cat.label}
                                </option>
                            ))}
                        </select>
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
                        <button type="submit" className="btn btn-primary">
                            {isEditing ? (
                                <h3>
                                    <IconContainer url={images["edit"]} size="30px" other={{ margin: "0 auto" }} />
                                    {' '}Edit
                                </h3>
                            ) : (
                                <h3>
                                    <IconContainer url={images["add"]} size="30px" other={{ margin: "0 auto" }} />
                                    {' '}Add
                                </h3>
                            )}
                        </button>
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            <h3>
                                <IconContainer url={images["cancel"]} size="30px" other={{ margin: "0 auto" }} />
                                {' '}Cancel
                            </h3>
                        </button>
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
            />
        </div>
    );
}