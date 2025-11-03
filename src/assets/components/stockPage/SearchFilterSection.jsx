import React from 'react';
import { IconContainer } from '../IconContainer';
import {CustomCategorySelect} from "./CustomCategorySelect";

export function SearchFilterSection({
                                        searchTerm,
                                        setSearchTerm,
                                        selectedCategory,
                                        setSelectedCategory,
                                        priceRange,
                                        setPriceRange,
                                        categories,
                                        filteredCount,
                                        totalCount,
                                        onClearFilters,
                                        images,
                                        CATEGORY_IMAGES
                                    }) {
    return (
        <div style={{
            background: 'white',
            padding: '25px',
            borderRadius: '16px',
            marginBottom: '30px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '2px solid #e5e7eb'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px'
            }}>
                <IconContainer url={images["search"]} size="35px" />
                <h2 style={{
                    fontSize: '1.5rem',
                    fontWeight: '700',
                    color: '#1e293b',
                    margin: 0
                }}>
                    Search & Filter
                </h2>
            </div>

            {/* Filter Inputs */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                marginBottom: '20px'
            }}>
                {/* Search Input */}
                <FilterInput
                    label="Search by Name or QR"
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Type to search..."
                />

                {/* Category Filter */}
                <div>
                    <label style={labelStyle}>Category</label>
                    <CustomCategorySelect
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        categories={categories}
                        images={images}
                        categoryImages={CATEGORY_IMAGES}
                    />
                </div>

                {/* Price Range */}
                <div>
                    <label style={labelStyle}>Price Range (DZD)</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="number"
                            value={priceRange.min}
                            onWheel={(e) => e.target.blur()}
                            onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                            placeholder="Min"
                            style={{ ...inputStyle, flex: 1 }}
                            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                        />
                        <input
                            type="number"
                            value={priceRange.max}
                            onWheel={(e) => e.target.blur()}
                            onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                            placeholder="Max"
                            style={{ ...inputStyle, flex: 1 }}
                            onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                        />
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '15px',
                borderTop: '1px solid #e5e7eb'
            }}>
                <span style={{
                    display: 'flex',
                    color: '#64748b',
                    fontSize: '14px',
                    fontWeight: '600',
                    gap: "12px",
                    alignItems: 'center'
                }}>
                    <IconContainer url={images["box"]} size="20px" />
                    Showing {filteredCount} of {totalCount} products
                </span>
                <button
                    onClick={onClearFilters}
                    style={clearButtonStyle}
                    onMouseOver={(e) => {
                        e.target.style.background = '#ef4444';
                        e.target.style.color = 'white';
                        e.target.style.borderColor = '#ef4444';
                    }}
                    onMouseOut={(e) => {
                        e.target.style.background = '#f1f5f9';
                        e.target.style.color = '#475569';
                        e.target.style.borderColor = '#e2e8f0';
                    }}
                >
                    ✕ Clear Filters
                </button>
            </div>
        </div>
    );
}

function FilterInput({ label, type, value, onChange, placeholder }) {
    return (
        <div>
            <label style={labelStyle}>{label}</label>
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
            />
        </div>
    );
}

const labelStyle = {
    display: 'block',
    color: '#475569',
    marginBottom: '8px',
    fontWeight: '600',
    fontSize: '14px'
};

const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '2px solid #e2e8f0',
    fontSize: '15px',
    transition: 'all 0.2s ease',
    outline: 'none',
    background: 'white'
};

const clearButtonStyle = {
    padding: '10px 20px',
    background: '#f1f5f9',
    color: '#475569',
    border: '2px solid #e2e8f0',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
};