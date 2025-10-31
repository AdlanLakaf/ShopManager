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
    checkoutBtnAcceptGreen: {
        background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
        color: "white",
        boxShadow: "0 2px 8px rgba(5, 150, 105, 0.3)",
    },
    checkoutBtnAcceptBlue: {
        background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
        color: "white",
        boxShadow: "0 2px 8px rgb(59 130 246 / 30%)",
    },
    checkoutBtnAcceptOrange: {
        background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
        color: "white",
        boxShadow: "0 2px 8px rgb(245 158 11 / 30%)",
    },
    checkoutBtnAcceptRed: {
        background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
        color: "white",
        boxShadow: "0 2px 8px rgb(239 68 68 / 30%)",
    },
    checkoutBtnAcceptHoverGreen: {
        transform: "translateY(-2px)",
        boxShadow: "0 4px 12px rgba(5, 150, 105, 0.4)",
    },
    checkoutBtnAcceptHoverBlue: {
        transform: "translateY(-2px)",
        boxShadow: "0 4px 12px rgb(59 130 246 / 40%)",
    },
    checkoutBtnAcceptHoverOrange: {
        background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
        transform: "translateY(-2px)",
        boxShadow: "0 4px 12px rgb(245 158 11 / 40%)",
    },
    checkoutBtnAcceptHoverRed: {
        background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
        boxShadow: "0 4px 12px rgb(239 68 68 / 40%)",
    },
    checkoutBtnDisabled: {
        background: "#d1d5db",
        cursor: "not-allowed",
        opacity: "0.5",
    },
    content: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
    },
};

export function PrimaryButton({ text, image = null,color="green", buttonProps }) {
    const [hover, setHover] = useState(false);
    const theme = {
        green: styles.checkoutBtnAcceptGreen,
        blue: styles.checkoutBtnAcceptBlue,
        orange: styles.checkoutBtnAcceptOrange,
        red: styles.checkoutBtnAcceptRed
    }
    const hoverTheme = {
        green: styles.checkoutBtnAcceptHoverGreen,
        blue: styles.checkoutBtnAcceptHoverBlue,
        orange: styles.checkoutBtnAcceptHoverOrange,
        red: styles.checkoutBtnAcceptHoverRed
    }
    return (
        <button
            style={{
                ...styles.checkoutBtn,
                ...theme[color]??theme.green,
                ...(hover ? hoverTheme[color]??hoverTheme.green : {}),
                ...(buttonProps.disabled ? styles.checkoutBtnDisabled : {}),
            }}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            {...buttonProps}
        >
            <div style={styles.content}>
                {image && <IconContainer url={image} size="25px" />}
                <span>{text}</span>
            </div>
        </button>
    );
}
