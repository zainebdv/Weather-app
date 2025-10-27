import Exemple1 from '../components/Example1';
import Example2 from '../components/Example2';
import Example3 from '../components/Exemple3';
import Exemple4 from '../components/Exemple4';
import Exemple5 from '../components/Exemple5';

export default function Examples() {
    return (
        <div className="examples-container">
            <h1>Exemples</h1>
            <div className="examples-grid">
                <Exemple1 />
                <Example2 />
                <Example3 />
                <Exemple4 />
                <Exemple5 />
            </div>
        </div>
    );
}