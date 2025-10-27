import React, { useState} from "react";
import styles from"../styles/UseState.module.css";

export default function Exemple1(){
    const [city,setCity]=useState("Tunis");
    const handleChange=()=>{
        setCity(city === "Tunis" ? "Bizerte" : "Tunis");
    };
    return(
        <div>
            <h1>Bonjour {city} ⛅</h1>
            <button className={styles.btnStyle} onClick={handleChange}>Changer la ville</button>
        </div>
    );
}




