import React, { useEffect, useState } from 'react';
import '../../renderer/ProductsPage.css';
import {IconContainer} from './IconContainer';
import images from '../functions/imagesImporter';

function ProductList() {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        qrcode: '',
        name: '',
        price: '',
        stock: '',
        category: '',
        expirationDate: ''
    });

    // ✅ Load products from database (through preload)
    useEffect(() => {
        window.api.getProducts().then(setProducts).catch(console.error);
    }, []);

    useEffect(() => {
        let buffer = '';
        let timeout = null;

        const handleKeyPress = (e) => {
            // Ignore if modal is open or input is focused
            if (showModal || e.target.tagName === 'INPUT') {
                return;
            }

            // Clear buffer after 100ms of no input (end of scan)
            clearTimeout(timeout);

            if (e.key === 'Enter') {
                if (buffer.length > 0) {
                    console.log('Scanned:', buffer);
                    openProductByQR(buffer);
                    buffer = '';
                }
            } else if (e.key.length === 1) {
                // Add character to buffer
                buffer += e.key;

                // Auto-search after 100ms of no input
                timeout = setTimeout(() => {
                    if (buffer.length > 0) {
                        console.log('Auto-search:', buffer);
                        openProductByQR(buffer);
                        buffer = '';
                    }
                }, 100);
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        return () => {
            window.removeEventListener('keydown', handleKeyPress);
            clearTimeout(timeout);
        };
    }, [products, showModal]);

    const openProductByQR  = (qrCode) => {
        if (!qrCode || qrCode.trim() === '') {
            return;
        }

        const product = products.find(p =>
            p.qrcode && p.qrcode.toString() === qrCode.toString()
        );

        if (product) {
            alert(`Product with QR code "${qrCode}" Already Exists`);
        } else {
            handleAddClick(qrCode.toString())
        }
    };

    const handleAddClick = (qrcode ) => {
        setEditingProduct(null);
        setFormData({
            qrcode: qrcode.toString() || '',
            name: '',
            price: '',
            stock: '',
            category: '',
            expirationDate: ''
        });
        setShowModal(true);
    };

    const handleEditClick = (product) => {
        setEditingProduct(product);
        setFormData(product);
        setShowModal(true);
    };

    const handleDeleteClick = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            await window.api.deleteProduct(id);
            const updated = await window.api.getProducts();
            setProducts(updated);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (editingProduct) {
            await window.api.updateProduct({ ...formData, id: editingProduct.id });
        } else {
            await window.api.addProduct({
                ...formData,
                price: parseFloat(formData.price),
                stock: parseInt(formData.stock)
            });
        }

        setShowModal(false);
        const updated = await window.api.getProducts();
        setProducts(updated);
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="container">
            <div className="header">
                <h1><IconContainer url={images["store"]} size="70px" other={{margin: "0 auto"}}/> Product Manager</h1>
                <p>Manage your inventory with style</p>
            </div>

            <div className="add-btn-container" style={{margin: "30 auto"}}>
                <button className="btn btn-add" onClick={handleAddClick}>
                    <IconContainer url={images["add"]} size="30px" other={{margin: "0 auto"}}/>
                    Add New Product
                </button>
            </div>

            {products.length === 0 ? (
                <div className="empty-state">
                    <IconContainer url={images["box"]} size="100px" other={{margin: "0 auto"}}/>
                    <h3 style={{color: "black"}}>No Products Yet</h3>
                    <p style={{color: "black"}}>Start by adding your first product!</p>
                    <button className="btn btn-add" onClick={handleAddClick}>
                        Add Your First Product
                    </button>
                </div>
            ) : (
                <div className="products-grid">
                    {products.map((product) => (
                        <div key={product.id} className="product-card">
                            <div className="product-image">
                                <IconContainer size="100px" url={
                                    product.category === 'Milk'
                                        ? images["dairyProducts"]
                                        : product.category === 'Bread'
                                            ? images["bread"]
                                            : product.category === 'Rice'
                                                ? images["wheat"]
                                                : product.category === 'Sauces'
                                                    ? images["sauces"]
                                                    : product.category === 'Snacks'
                                                        ? images["cookie"]
                                                        : product.category === 'Drinks'
                                                            ? images["softDrink"]
                                                            : product.category === 'Frozen'
                                                                ? images["frozen"]
                                                                : product.category === 'Cleaning'
                                                                    ? images["cleaning"]
                                                                    : product.category === 'Personal'
                                                                        ? images["padlock"]
                                                                        : product.category === 'Pet'
                                                                            ? images["pets"]
                                                                            : product.category === 'Fruits'
                                                                                ? images["apple"]
                                                                                : product.category === 'Meat'
                                                                                    ? images["meat"]
                                                                                    : product.category === 'Fish'
                                                                                        ? images["fish"]
                                                                                        : images["box"]
                                } />

                            </div>
                            <div className="product-body">
                                <p className="product-name">{product.name}</p>
                                <span className="product-category">{product.category}</span>
                                <div className="product-info">
                                    <span className="product-price">{product.price} DZD</span>
                                    <span className="product-stock">Stock: {product.stock}</span>
                                </div>
                                <div className="product-actions">
                                    <button
                                        className="btn btn-edit"
                                        onClick={() => handleEditClick(product)}
                                    >
                                        <IconContainer url={images["edit"]} size="30px" other={{margin: "0 auto"}}/> Edit
                                    </button>
                                    <button
                                        className="btn btn-delete"
                                        onClick={() => handleDeleteClick(product.id)}
                                    >
                                        <IconContainer url={images["bin"]} size="30px" other={{margin: "0 auto"}}/> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <div style={{display: "flex", alignItems: "center", fontSize: "1.7rem", fontWeight: "bold" }}>
                                {editingProduct
                                    ? <div className="inline-flex"><IconContainer url={images["edit"]} size="30px"/><span>Edit an Existing Item</span></div>
                                    : <div className="inline-flex"><IconContainer url={images["add"]} size="30px"/><span>Add a new Item</span></div>}
                            </div>
                            <p>
                                {editingProduct
                                    ? 'Update product details'
                                    : 'Fill in the product information'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label>Product QR code *</label>
                                <input
                                    type="text"
                                    name="qrcode"
                                    value={formData.qrcode}
                                    onChange={handleChange}
                                    placeholder="Enter product QR code"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Product Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter product name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Category *</label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a category</option>
                                    <option value="Milk">Milk & Eggs</option>
                                    <option value="Bread">Bread & Bakery</option>
                                    <option value="Rice">Rice & Pasta</option>
                                    <option value="Sauces">Sauces & Spices</option>
                                    <option value="Snacks">Snacks & Sweets</option>
                                    <option value="Drinks">Drinks</option>
                                    <option value="Frozen">Frozen Food</option>
                                    <option value="Cleaning">Cleaning Items</option>
                                    <option value="Personal">Personal Care</option>
                                    <option value="Pet">Pet Food</option>
                                    <option value="Fruits">Fruits & Vegetables</option>
                                    <option value="Meat">Meat & Chicken</option>
                                    <option value="Fish">Fish & Seafood</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Price (DZD) *</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="0.00"
                                    step="1"
                                    min="0"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Stock Quantity *</label>
                                <input
                                    type="number"
                                    name="stock"
                                    value={formData.stock}
                                    onChange={handleChange}
                                    placeholder="0"
                                    min="0"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Expiration Date *</label>
                                <input
                                    type="date"
                                    name="expirationDate"
                                    value={formData.expirationDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">
                                    {editingProduct
                                        ? <h3><IconContainer url={images["edit"]} size="30px" other={{margin: "0 auto"}}/> Edit</h3>
                                        : <h3><IconContainer url={images["add"]} size="30px" other={{margin: "0 auto"}}/> Add</h3>
                                    }
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    <h3><IconContainer url={images["cancel"]} size="30px" other={{margin: "0 auto"}}/> Cancel</h3>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProductList;
