import React, { useState } from "react";
import styles from"../styles/UseState.module.css";

export default function Example3() {
    const [isStyled, setIsStyled] = useState(false);

    const togglestyle = () => {
setIsStyled((prev) => !prev);
    };
    const style= {
        backgroundcolor: isStyled ? "yellow" : "green",
        color: isStyled ? "black" : "white",
        padding: "10px",
        borderRadius: "6px",
    };

    return (
        <div>
            <h1 style={style}>GoodMorning ☀️</h1>    
            <button className={styles.btnStyle} onClick={togglestyle}>Changer le style</button>
        </div>
    );
}