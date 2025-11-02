import React, { useState } from "react";
import { IconContainer } from "../IconContainer";

const styles = {
    actionsContainer: {
        width: "100%",
        display: "flex",
        gap: "10px",
        justifyContent: "space-evenly",
        flexWrap: "wrap",

    },
    iconBtn: {
        width: "55px",
        height: "55px",
        padding: "0",
        border: "2px solid",
        borderRadius: "50%",
        fontSize: "18px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    editBtn: {
        background: "#eff6ff",
        color: "#3b82f6",
        borderColor: "#bfdbfe",
    },
    editBtnHover: {
        background: "#3b82f6",
        borderColor: "#3b82f6",
        transform: "rotate(-10deg) scale(1.1)",
        filter: "drop-shadow(0 4px 8px rgba(59, 130, 246, 0.3))",
    },
    deleteBtn: {
        background: "#fef2f2",
        color: "#dc2626",
        borderColor: "#fecaca",
    },
    deleteBtnHover: {
        background: "#dc2626",
        borderColor: "#dc2626",
        transform: "rotate(10deg) scale(1.1)",
        filter: "drop-shadow(0 4px 8px rgba(220, 38, 38, 0.3))",
    },
};

function IconButton({ type, image, onClick }) {
    const [hover, setHover] = useState(false);

    const isEdit = type === "edit";
    const baseStyle = isEdit ? styles.editBtn : styles.deleteBtn;
    const hoverStyle = isEdit ? styles.editBtnHover : styles.deleteBtnHover;
    const title = isEdit ? "Edit" : "Delete";
    const iconSize = "20px";

    return (
        <button
            style={{
                ...styles.iconBtn,
                ...baseStyle,
                ...(hover ? hoverStyle : {}),
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={onClick}
            title={title}
        >
            {image ? <IconContainer url={image} size={iconSize} /> : (isEdit ? "✏️" : "🗑️")}
        </button>
    );
}

export function ActionButtons({ onEdit, onDelete, editIcon, deleteIcon }) {
    return (
        <div style={styles.actionsContainer}>
            <IconButton
                type="edit"
                image={editIcon}
                onClick={onEdit}
            />
            <IconButton
                type="delete"
                image={deleteIcon}
                onClick={onDelete}
            />
        </div>
    );
}