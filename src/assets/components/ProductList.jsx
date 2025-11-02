import React, { useEffect, useState, useMemo } from 'react';
import '../../renderer/ProductsPage.css';
import {IconContainer} from './IconContainer';
import images from '../functions/imagesImporter';
import {ActionButtons} from "./buttons/ActionButtons";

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

    // Search & Filter States
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });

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

    const categories = [
        'Milk', 'Bread', 'Rice', 'Sauces', 'Snacks', 'Drinks',
        'Frozen', 'Cleaning', 'Personal', 'Pet', 'Fruits', 'Meat', 'Fish'
    ];

    useEffect(() => {
        window.api.getProducts().then(setProducts).catch(console.error);
    }, []);

    useEffect(() => {
        let buffer = '';
        let timeout = null;

        const handleKeyPress = (e) => {
            if (showModal || e.target.tagName === 'INPUT') {
                return;
            }

            clearTimeout(timeout);

            if (e.key === 'Enter') {
                if (buffer.length > 0) {
                    console.log('Scanned:', buffer);
                    openProductByQR(buffer);
                    buffer = '';
                }
            } else if (e.key.length === 1) {
                buffer += e.key;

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

    // Filtered Products with useMemo for performance
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            // Search by name or QR code
            const matchesSearch = searchTerm === '' ||
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.qrcode?.toString().toLowerCase().includes(searchTerm.toLowerCase());

            // Filter by category
            const matchesCategory = selectedCategory === '' || product.category === selectedCategory;

            // Filter by price range
            const minPrice = priceRange.min === '' ? 0 : parseFloat(priceRange.min);
            const maxPrice = priceRange.max === '' ? Infinity : parseFloat(priceRange.max);
            const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchTerm, selectedCategory, priceRange]);

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('');
        setPriceRange({ min: '', max: '' });
    };

    const openProductByQR = (qrCode) => {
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

    const handleAddClick = (qrcode) => {
        setEditingProduct(null);
        setFormData({
            qrcode: qrcode?.toString() || '',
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
            <div className="products-section">
                {/* Add Button - Modern Design */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    marginBottom: '30px'
                }}>
                    <button
                        className="btn btn-add"
                        onClick={() => handleAddClick('')}
                        style={{
                            background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                            color: 'white',
                            padding: '14px 32px',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '16px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                        onMouseOver={(e) => {
                            e.currentTarget.style.transform = 'translateY(-2px)';
                            e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.5)';
                        }}
                        onMouseOut={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 14px rgba(59, 130, 246, 0.4)';
                        }}
                    >
                        <IconContainer url={images["add"]} size="24px"/>
                        <span>Add New Product</span>
                    </button>
                </div>

                {/* Search & Filter Section - Improved Design */}
                <div style={{
                    background: 'white',
                    padding: '25px',
                    borderRadius: '16px',
                    marginBottom: '30px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    border: '2px solid #e5e7eb'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '20px'
                    }}>
                        <span style={{fontSize: '24px'}}><IconContainer url={images["search"]} size="35px" ></IconContainer></span>
                        <h2 style={{
                            fontSize: '1.5rem',
                            fontWeight: '700',
                            color: '#1e293b',
                            margin: 0
                        }}>Search & Filter</h2>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: '20px',
                        marginBottom: '20px'
                    }}>
                        {/* Search Input */}
                        <div>
                            <label style={{
                                display: 'block',
                                color: '#475569',
                                marginBottom: '8px',
                                fontWeight: '600',
                                fontSize: '14px'
                            }}>
                                Search by Name or QR
                            </label>
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Type to search..."
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    borderRadius: '10px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '15px',
                                    transition: 'all 0.2s ease',
                                    outline: 'none'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            />
                        </div>

                        {/* Category Filter */}
                        <div>
                            <label style={{
                                display: 'block',
                                color: '#475569',
                                marginBottom: '8px',
                                fontWeight: '600',
                                fontSize: '14px'
                            }}>
                                Category
                            </label>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '12px 16px',
                                    borderRadius: '10px',
                                    border: '2px solid #e2e8f0',
                                    fontSize: '15px',
                                    cursor: 'pointer',
                                    outline: 'none',
                                    background: 'white'
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                            >
                                <option value="">All Categories</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>
                        </div>

                        {/* Price Range */}
                        <div>
                            <label style={{
                                display: 'block',
                                color: '#475569',
                                marginBottom: '8px',
                                fontWeight: '600',
                                fontSize: '14px'
                            }}>
                                Price Range (DZD)
                            </label>
                            <div style={{display: 'flex', gap: '10px'}}>
                                <input
                                    type="number"
                                    value={priceRange.min}
                                    onChange={(e) => setPriceRange({...priceRange, min: e.target.value})}
                                    placeholder="Min"
                                    style={{
                                        flex: 1,
                                        width: '100px',
                                        padding: '12px 16px',
                                        borderRadius: '10px',
                                        border: '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                                <input
                                    type="number"
                                    value={priceRange.max}
                                    onChange={(e) => setPriceRange({...priceRange, max: e.target.value})}
                                    placeholder="Max"
                                    style={{
                                        flex: 1,
                                        width: '100px',
                                        padding: '12px 16px',
                                        borderRadius: '10px',
                                        border: '2px solid #e2e8f0',
                                        fontSize: '15px',
                                        outline: 'none'
                                    }}
                                    onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                                    onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Filter Info & Clear Button */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        paddingTop: '15px',
                        borderTop: '1px solid #e5e7eb'
                    }}>
                    <span style={{
                        color: '#64748b',
                        fontSize: '14px',
                        fontWeight: '600'
                    }}>
                        📦 Showing {filteredProducts.length} of {products.length} products
                    </span>
                        <button
                            onClick={clearFilters}
                            style={{
                                padding: '10px 20px',
                                background: '#f1f5f9',
                                color: '#475569',
                                border: '2px solid #e2e8f0',
                                borderRadius: '8px',
                                fontWeight: '600',
                                fontSize: '14px',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                            }}
                            onMouseOver={(e) => {
                                e.target.style.background = '#ef4444';
                                e.target.style.color = 'white';
                                e.target.style.borderColor = '#ef4444';
                            }}
                            onMouseOut={(e) => {
                                e.target.style.background = '#f1f5f9';
                                e.target.style.color = '#475569';
                                e.target.style.borderColor = '#e2e8f0';
                            }}
                        >
                            ✕ Clear Filters
                        </button>
                    </div>
                </div>

                {filteredProducts.length === 0 ? (
                    <div className="empty-state">
                        <IconContainer url={images["box"]} size="100px" other={{margin: "0 auto"}}/>
                        <h3 style={{color: "black"}}>
                            {products.length === 0 ? 'No Products Yet' : 'No Products Found'}
                        </h3>
                        <p style={{color: "black"}}>
                            {products.length === 0
                                ? 'Start by adding your first product!'
                                : 'Try adjusting your search or filters'}
                        </p>
                        {products.length === 0 && (
                            <button className="btn btn-add" onClick={() => handleAddClick('')}>
                                Add Your First Product
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-image">
                                    <IconContainer size="100px" url={images[categoryImages[product.category] || categoryImages.Default]} />
                                </div>
                                <div className="product-body">
                                    <p className="product-name">{product.name}</p>
                                    <span className={`product-category ${product.category.toLowerCase()}`}>{product.category}</span>
                                    <div className="product-info">
                                        <span className="product-price">{product.price}</span>
                                        <span className={`product-stock ${
                                            product.stock === 0 ? 'out-of-stock' :
                                                product.stock < 10 ? 'low-stock' :
                                                    'in-stock'
                                        }`}>
                                        Stock: {product.stock}
                                    </span>
                                    </div>
                                    <div className="product-actions">
                                        <ActionButtons
                                            onEdit={() => handleEditClick(product)}
                                            onDelete={() => handleDeleteClick(product.id)}
                                            editIcon={images["edit"]}
                                            deleteIcon={images["bin"]}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal remains the same */}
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
        </div>
    );
}

export default ProductList;