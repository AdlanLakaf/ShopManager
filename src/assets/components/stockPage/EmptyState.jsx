import React from 'react';
import { IconContainer } from '../IconContainer';

export function EmptyState({ hasProducts, onAddClick, images }) {
    return (
        <div className="empty-state">
            <IconContainer url={images["box"]} size="100px" other={{ margin: "0 auto" }} />
            <h3 style={{ color: "black" }}>
                {hasProducts ? 'No Products Found' : 'No Products Yet'}
            </h3>
            <p style={{ color: "black" }}>
                {hasProducts
                    ? 'Try adjusting your search or filters'
                    : 'Start by adding your first product!'}
            </p>
            {!hasProducts && (
                <button className="btn btn-add" onClick={onAddClick}>
                    Add Your First Product
                </button>
            )}
        </div>
    );
}