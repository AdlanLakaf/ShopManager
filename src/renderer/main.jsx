import React from 'react';
import ReactDOM from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import './ProductsPage.css';
import { CartProvider } from '../assets/hooks/context/CartContext';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <CartProvider>
            <HashRouter>
                <App />
            </HashRouter>
        </CartProvider>
    </React.StrictMode>
);