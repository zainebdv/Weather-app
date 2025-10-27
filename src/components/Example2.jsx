import React, { useState } from "react";
import styles from"../styles/UseState.module.css";;

export default function Example2() {
  const [weather, setWeather] = useState("☀️soleil");

  const toggleWeather = () => {
	setWeather((prev) => (prev === "☀️soleil" ? "🌧️Pluie" : "☀️soleil"));
  };

  return (
	<div>
	  <h1>Météo actuelle : {weather}</h1>
	  <button className={styles.btnStyle} onClick={toggleWeather}>Changer la météo</button>
	</div>
  );
}