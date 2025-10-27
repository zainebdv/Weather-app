import { NavLink } from "react-router-dom";
import '../styles/NavBar.css';

export default function NavBar() {
    return (
        <nav className="navbar">
            <ul className="nav-links">
                <li>
                    <NavLink to="/" 
                     className={({ isActive }) => (isActive ? "active" : "")}>Acceuil</NavLink>
                </li>
                <li>
                    <NavLink to="/weather" 
                    className={({ isActive }) => (isActive ? "active" : "")}>Weather</NavLink>
                </li>
                <li>
                    <NavLink to="/examples" 
                    className={({ isActive }) => (isActive ? "active" : "")}>Exemples</NavLink>
                </li>
                <li>
                    <NavLink to="/about" 
                    className={({ isActive }) => (isActive ? "active" : "")} >A propos</NavLink>
                </li> 
            </ul>
        </nav>
    );
}