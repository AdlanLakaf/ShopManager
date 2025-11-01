import React, {memo} from "react";

export const QuickAddList = memo( ({products, addToCart}) => {
    const lastProducts = products.length > 4 ? products.slice(products.length-4, products.length) : products;
    return (
        <>
            <div className="calc-row total" style={{ marginTop: '30px' }}>
                <span className="calc-label">Quick Add Products:</span>
            </div>
            <div className="products-grid">
                {lastProducts.map(product => (
                    <div
                        key={product.id}
                        className="product-item"
                        onClick={() => addToCart(product)}
                    >
                        <div className="product-name">{product.name}</div>
                        <div className="product-price">${product.price.toFixed(2)}</div>
                    </div>
                ))}
            </div>
        </>
    )
});
