import { useState } from "react";
import "./App.css";
import IframePage from "./IframePage";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="App">
      <nav className="navbar">
        <h1 className="logo">MyWebsite</h1>
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>
          Welcome to <span>Your Home Page</span>
        </h1>
        <p>Build beautiful and responsive websites quickly using React & CSS.</p>
        <div className="hero-buttons">
          <a href="#get-started" className="btn primary">
            Get Started →
          </a>
          <a href="#learn-more" className="btn secondary">
            Learn More
          </a>
        </div>
      </header>

      {/* Features Section */}
      <section id="features" className="features">
        <h2>Features</h2>
        <p>What makes this awesome?</p>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>⚡ Fast</h3>
            <p>Optimized for performance and speed.</p>
          </div>
          <div className="feature-card">
            <h3>📱 Responsive</h3>
            <p>Looks great on all screen sizes.</p>
          </div>
          <div className="feature-card">
            <h3>🎨 Modern</h3>
            <p>Sleek design with custom CSS.</p>
          </div>
        </div>
      </section>
      <IframePage />

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} MyWebsite. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
