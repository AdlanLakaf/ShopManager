import React from 'react';
import { IconContainer } from '../IconContainer';

export function AddProductButton({ onClick, images }) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '30px'
        }}>
            <button
                onClick={onClick}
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
                    gap: '10px',
                    width: "100%",
                    justifyContent: "center"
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
                <IconContainer url={images["add"]} size="24px" />
                <span>Add New Product</span>
            </button>
        </div>
    );
}