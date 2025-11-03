import React from "react";
import { IconContainer } from "../IconContainer";
import "../../styles/ActionButtons.css";

export function ActionButtons({ onEdit, onDelete, editIcon, deleteIcon }) {
    return (
        <div className="product-actions">
            <button
                className="action-btn edit-btn"
                onClick={onEdit}
                title="Edit Product"
            >
                <IconContainer url={editIcon} size="18px" />
            </button>
            <button
                className="action-btn delete-btn"
                onClick={onDelete}
                title="Delete Product"
            >
                <IconContainer url={deleteIcon} size="18px" />
            </button>
        </div>

    );
}