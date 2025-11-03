import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import ProductList from "../assets/components/ProductList";
import CalculationPage from "./CalculationPage";
import './App.css';
import {IconContainer} from "../assets/components/IconContainer";
import images from "../assets/functions/imagesImporter";

function App() {
    const [count, setCount] = useState(0);
    const navigate = useNavigate();
    return (
        <div>
            <nav className="nav-container">
                <Link to="/" className="nav-btn products-btn">
                    <IconContainer url={images["cube"]} size="20px" />
                    <span className="btn-text">Products</span>
                </Link>
                <Link to="/calculation" className="nav-btn calculate-btn">
                    <IconContainer url={images["calculator"]} size="20px" />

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