import React from "react";
export default function Header() {


    const styleBizerte = {
        backgroundColor: "green",
        color: "white",
        boxshadow: "2px 2px 2px black"}

        const styleSousse = {
        backgroundColor: "blue",
        color: "white",
        boxshadow: "2px 2px 2px black"}


        const weather={ville:"sousse" , temperature:"45°"}
        return (
        <div>
            <h1> My Weather App</h1>
            <h2 style={{color:"red"}}> 14/10/2025 </h2>
            <h3 style={weather.ville==="Bizerte"?styleBizerte:styleSousse}>    Weather in {weather.ville} - {weather.temperature} </h3>
            

        </div>
    )
}