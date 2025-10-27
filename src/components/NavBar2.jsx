import react from "react";
import { Link } from "react-router-dom";
import '../styles/NavBar.css';

export default function NavBar() {
    return (
        <nav className="navbar">
            <ul className="navbar">
                <li>
                    <Link to="/" className= "{{(isActive)} => isActive ? 'active' : ''}  "
                                  > Acceuil </Link>
                    </li>
                <li>
                    <Link to="/weather">Weather</Link>
                    </li>
                <li>
                    <Link to="/about">A propos</Link>
                    </li> 
            </ul>
        </nav>
    );
}