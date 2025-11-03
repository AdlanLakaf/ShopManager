import React from "react";
import "../../styles/ConfirmDialog.css"
export function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }) {
    if (!isOpen) return null;

    return (
        <div className="confirm-overlay" onClick={onCancel}>
            <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
                <h2>{title}</h2>
                <p>{message}</p>
                <div className="confirm-actions">
                    <button className="cancel-btn-popup" onClick={onCancel}>Cancel</button>
                    <button className="delete-btn-popup" onClick={onConfirm}>Delete</button>
                </div>
            </div>
        </div>
    );
}
