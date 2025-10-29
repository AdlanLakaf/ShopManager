import { useEffect, useState } from "react";

export function useBarcodeScanner(onScanComplete) {
    const [barcode, setBarcode] = useState("");
    const [lastTime, setLastTime] = useState(0);

    useEffect(() => {
        const handleKeyDown = (e) => {
            const now = Date.now();

            // If more than 100ms passed between keys, reset
            if (now - lastTime > 100) {
                setBarcode("");
            }

            if (e.key === "Enter") {
                if (barcode.length > 0) {
                    onScanComplete(barcode);
                    setBarcode("");
                }
            } else if (/^[a-zA-Z0-9]$/.test(e.key)) {
                setBarcode((prev) => prev + e.key);
            }

            setLastTime(now);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [barcode, lastTime, onScanComplete]);
}