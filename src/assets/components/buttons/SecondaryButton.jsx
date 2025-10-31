import { IconContainer } from "../IconContainer";
import React, { useState } from "react";

const styles = {
    checkoutBtn: {
        flex: 1,
        padding: "12px 20px",
        border: "none",
        borderRadius: "10px",
        fontSize: "15px",
        fontWeight: 600,
        cursor: "pointer",
        transition: "all 0.2s",
        fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    },
    checkoutBtnCancel: {
        border: "2px solid #e5e7eb",
        background: "white",
        color: "#6b7280",
    },
    checkoutBtnCancelHover: {
        background: "#f3f4f6",
    },
    content: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
    },
};

export function SecondaryButton({ text, image = null, buttonProps }) {
    const [hover, setHover] = useState(false);

    return (
        <button
            style={{
                ...styles.checkoutBtn,
                ...styles.checkoutBtnCancel,
                ...(hover ? styles.checkoutBtnCancelHover : {}),
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}

            {...buttonProps}
        >
            <div style={styles.content}>
                {image && <IconContainer url={image} size="20px" />}
                <span>{text}</span>
            </div>
        </button>
    );
}
