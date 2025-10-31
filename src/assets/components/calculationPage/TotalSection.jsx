import React from "react";

export function TotalSection({total}) {
    return (
        <div className="calc-row total" style={{ marginTop: '30px' }}>
            <span className="calc-label">Total:</span>
            <span className="calc-value">{total.toFixed(2)} DA</span>
        </div>
    );
}