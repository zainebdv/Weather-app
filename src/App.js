import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import About from "./pages/About";
import Examples from "./pages/Examples";
import Search from "./components/Search";

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Search />
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/about" element={<About />} />
            <Route path="/examples" element={<Examples />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
