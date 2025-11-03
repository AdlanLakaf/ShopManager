import React from 'react';
import { IconContainer } from '../IconContainer';
import { ActionButtons } from '../buttons/ActionButtons';

export function ProductCard({ product, categoryImages, images, onEdit, onDelete }) {
    return (
        <div className="product-card">
            <div className="product-image">
                <IconContainer
                    size="100px"
                    url={images[categoryImages[product.category] || categoryImages.Default]}
                />
            </div>
            <div className="product-body">
                <p className="product-name">{product.name}</p>
                <span className={`product-category ${product.category.toLowerCase()}`}>
                    {product.category}
                </span>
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
                <ActionButtons
                    onEdit={() => onEdit(product)}
                    onDelete={() => onDelete(product.id)}
                    editIcon={images["edit"]}
                    deleteIcon={images["bin"]}
                    iconOnly={false}
                />
            </div>
        </div>
    );
}