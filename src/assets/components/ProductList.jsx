import React, { useEffect, useState, useMemo, useCallback } from 'react';
import '../../renderer/ProductsPage.css';
import { IconContainer } from './IconContainer';
import images from '../functions/imagesImporter';
import { ProductCard } from './stockPage/ProductCard';
import { SearchFilterSection } from './stockPage/SearchFilterSection';
import { AddProductButton } from './stockPage/AddProductButton';
import { ProductModal } from './stockPage/ProductModal';
import { EmptyState } from './stockPage/EmptyState';
import {ConfirmDialog} from "./stockPage/ConfirmDialog";

const CATEGORY_IMAGES = {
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

const CATEGORIES = [
    'Milk', 'Bread', 'Rice', 'Sauces', 'Snacks', 'Drinks',
    'Frozen', 'Cleaning', 'Personal', 'Pet', 'Fruits', 'Meat', 'Fish'
];

const INITIAL_FORM_DATA = {
    qrcode: '',
    name: '',
    price: '',
    stock: '',
    category: '',
    expirationDate: ''
};

function ProductList() {
    const [products, setProducts] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    // Load products on mount
    useEffect(() => {
        loadProducts();
    }, []);

    // QR Scanner
    useEffect(() => {
        let buffer = '';
        let timeout = null;

        const handleKeyPress = (e) => {
            if (showModal || e.target.tagName === 'INPUT') return;

            clearTimeout(timeout);

            if (e.key === 'Enter' && buffer.length > 0) {
                openProductByQR(buffer);
                buffer = '';
            } else if (e.key.length === 1) {
                buffer += e.key;
                timeout = setTimeout(() => {
                    if (buffer.length > 0) {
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

    // Filter products
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = searchTerm === '' ||
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.qrcode?.toString().toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory === '' || product.category === selectedCategory;

            const minPrice = priceRange.min === '' ? 0 : parseFloat(priceRange.min);
            const maxPrice = priceRange.max === '' ? Infinity : parseFloat(priceRange.max);
            const matchesPrice = product.price >= minPrice && product.price <= maxPrice;

            return matchesSearch && matchesCategory && matchesPrice;
        });
    }, [products, searchTerm, selectedCategory, priceRange]);

    const loadProducts = async () => {
        try {
            const data = await window.api.getProducts();
            setProducts(data);
        } catch (error) {
            console.error('Failed to load products:', error);
        }
    };

    const clearFilters = useCallback(() => {
        setSearchTerm('');
        setSelectedCategory('');
        setPriceRange({ min: '', max: '' });
    }, []);

    const openProductByQR = useCallback((qrCode) => {
        if (!qrCode?.trim()) return;

        const product = products.find(p =>
            p.qrcode?.toString() === qrCode.toString()
        );

        if (product) {
            alert(`Product with QR code "${qrCode}" Already Exists`);
        } else {
            handleAddClick(qrCode.toString());
        }
    }, [products]);

    const handleAddClick = useCallback((qrcode = '') => {
        setEditingProduct(null);
        setFormData({
            ...INITIAL_FORM_DATA,
            qrcode: qrcode.toString()
        });
        setShowModal(true);
    }, []);

    const handleEditClick = useCallback((product) => {
        setEditingProduct(product);
        setFormData(product);
        setShowModal(true);
    }, []);

    const handleDeleteClick = (id) => {
        setSelectedId(id);
        setConfirmOpen(true);
    };

    const handleConfirm = useCallback(async () => {
        if (!selectedId) return;
        await window.api.deleteProduct(selectedId);
        await loadProducts();
        setConfirmOpen(false);
        setSelectedId(null);
    }, [selectedId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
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
            await loadProducts();
        } catch (error) {
            console.error('Failed to save product:', error);
        }
    };

    const handleChange = useCallback((e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }, []);

    return (
        <div className="container">
            <div className="header">
                <h1>
                    <IconContainer url={images["store"]} size="70px" other={{ margin: "0 auto" }} />
                    {' '}Product Manager
                </h1>
                <p>Manage your inventory with style</p>
            </div>

            <div className="products-section">
                <AddProductButton onClick={() => handleAddClick()} images={images} />

                <SearchFilterSection
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    priceRange={priceRange}
                    setPriceRange={setPriceRange}
                    categories={CATEGORIES}
                    filteredCount={filteredProducts.length}
                    totalCount={products.length}
                    onClearFilters={clearFilters}
                    images={images}
                    CATEGORY_IMAGES={CATEGORY_IMAGES}
                />

                {filteredProducts.length === 0 ? (
                    <EmptyState
                        hasProducts={products.length > 0}
                        onAddClick={() => handleAddClick()}
                        images={images}
                    />
                ) : (
                    <div className="products-grid">
                        {filteredProducts.map(product => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                categoryImages={CATEGORY_IMAGES}
                                images={images}
                                onEdit={handleEditClick}
                                onDelete={handleDeleteClick}
                            />
                        ))}
                        <ConfirmDialog
                            isOpen={confirmOpen}
                            title="Delete Product"
                            message="Are you sure you want to delete this product?"
                            onConfirm={handleConfirm}
                            onCancel={() => setConfirmOpen(false)}
                        />
                    </div>
                )}

                <ProductModal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    onSubmit={handleSubmit}
                    formData={formData}
                    setFormData={setFormData}
                    onChange={handleChange}
                    isEditing={!!editingProduct}
                    images={images}
                    CATEGORY_IMAGES={CATEGORY_IMAGES}
                    categories={CATEGORIES}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}


                />
            </div>
        </div>
    );
}

export default ProductList;