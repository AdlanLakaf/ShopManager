import React, { useState, useRef, useEffect } from 'react';
import { IconContainer } from '../IconContainer';

export function CustomCategorySelect({ value, onChange, categories, images, categoryImages}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div ref={dropdownRef} style={{ position: 'relative' }}>
            <div
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    border: '2px solid #e2e8f0',
                    fontSize: '15px',
                    cursor: 'pointer',
                    background: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}
            >
                {value ? (
                    <>
                        <IconContainer url={images[categoryImages[value]]} size="20px" />
                        <span>{value}</span>
                    </>
                ) : (
                    <span style={{ color: '#9ca3af' }}>All Categories</span>
                )}
            </div>

            {isOpen && (
                <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '4px',
                    background: 'white',
                    border: '2px solid #e2e8f0',
                    borderRadius: '10px',
                    maxHeight: '300px',
                    overflowY: 'auto',
                    zIndex: 1000,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                    <div
                        onClick={() => {
                            onChange({ target: { value: '' } });
                            setIsOpen(false);
                        }}
                        style={{
                            padding: '12px 16px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            transition: 'background 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.background = '#f1f5f9'}
                        onMouseLeave={(e) => e.target.style.background = 'white'}
                    >
                        <span>All Categories</span>
                    </div>
                    {categories.map(cat => (
                        <div
                            key={cat}
                            onClick={() => {
                                onChange({ target: { value: cat } });
                                setIsOpen(false);
                            }}
                            style={{
                                padding: '12px 16px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                transition: 'background 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = '#f1f5f9'}
                            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                        >
                            <IconContainer url={images[categoryImages[cat]]} size="20px" />

                            <span>{cat}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}