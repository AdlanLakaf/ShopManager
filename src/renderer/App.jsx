import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import ProductList from "../assets/components/ProductList";
import CalculationPage from "./CalculationPage";
import './App.css';

function App() {
    const [count, setCount] = useState(0);
    const navigate = useNavigate();
    return (
        <div>
            <nav className="nav-container">
                <Link to="/" className="nav-btn products-btn">
                    <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path>
                    </svg>
                    <span className="btn-text">Products</span>
                </Link>
                <Link to="/calculation" className="nav-btn calculate-btn">
                    <svg className="btn-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                    <span className="btn-text">Calculate</span>
                </Link>
            </nav>

            <Routes>
                <Route path="/" element={<ProductList/>}/>
                <Route path="/calculation" element={<CalculationPage/>}/>
            </Routes>
        </div>
    );
}

export default App;