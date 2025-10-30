import {IconContainer} from "../IconContainer";
import images from "../../functions/imagesImporter";
import React from "react";

export function PageHeader(){
    return (
        <div className="header" style={{margin: "30 auto"}}>
            <div style={{display: "flex", alignItems: "center",justifyContent: "center", fontSize: "1.8rem", fontWeight: "bold" , color: "black" , gap: "16px"}}>
                <IconContainer url={images["shoppingCart"]} size="70px" />
                <div>
                    <span>Shopping Cart Calculator</span>
                    <p>Add products and see real-time calculations</p>
                </div>
            </div>
        </div>
    );
}