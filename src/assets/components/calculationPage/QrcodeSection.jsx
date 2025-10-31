import React from "react";
import {SecondaryButton} from "../buttons/SecondaryButton";

export function QrcodeSection({qrInput, setQrInput , findProductByQR}) {
    const handleQRKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleQRSubmit();
        }
    };
    const handleQRSubmit = () => {
        const trimmed = qrInput.trim();
        if (trimmed) {
            findProductByQR(trimmed);
            setQrInput(''); // clear after submission
        }
    };

    return (
        <>
            <div className="calc-row total">
                <span className="calc-label">QR Code Scanner:</span>
            </div>
            <div className="settings-input">
                <input
                    type="text"
                    value={qrInput}
                    onChange={(e) => setQrInput(e.target.value)}
                    onKeyDown={handleQRKeyDown}
                    placeholder="Scan or enter QR code"
                    autoComplete="off"
                />
                <SecondaryButton text="Add" buttonProps={{onClick: handleQRSubmit}} />
            </div>
        </>
    )
}