import React, { useState } from "react";
import styles from"../styles/UseState.module.css";

export default function Exemple4() {
    const [countLikes, setCountLikes] = useState(0);

    const incrementLikes = () => {
        setCountLikes((prev) => prev + 1);
    };
    return(
        <div>
            <h1>compteur de likes: </h1>
            <button className={styles.btnLike} onClick={incrementLikes}>👍{countLikes}</button>
        </div>
    );
}