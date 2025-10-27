import React, { useState } from "react";
import styles from "../styles/UseState.module.css";

export default function Exemple4() {
    const [liked, setLiked] = useState(false);
    const togglelike = () => {
        setLiked((prev) => !prev);
    };
    return(
        <div>
            <h1>Donner votre avis:</h1>
            <button className={styles.btnStyle} 
            onClick={togglelike}
            style={{ fontSize: "24px" ,
                backgroundColor: "none" ,
                border: "none",
            }}>{liked ? "❤️" : "🤍"}</button>
        </div>
    );
}    
    