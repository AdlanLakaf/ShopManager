import boxImg from "../images/box.png";
import React from "react";

export function IconContainer({url,size,other}) {
    return (
        <div
            style={{
                backgroundImage: `url(${url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                width: `${size}`,
                height: `${size}`,
                ...other
            }}
        />
    )
}
