import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <header className="hero-section">
        <h1>Welcome to My Landing Page</h1>
        <p>Simple React landing page using separate JS and CSS files</p>
        <button className="cta-button">Get Started</button>
      </header>

      <section className="features-section">
        <h1>Features</h1>
        <div className="features-grid">
          <div className="feature-card">
            <h2>Fast</h2>
            <p>Performs Actions Quickly with Minimal Delay</p>
          </div>
          <div className="feature-card">
            <h2>Responsive</h2>
            <p>Layout Automatically Adapts different Screen sizes</p>
            </div>
          <div className="feature-card">
            <h2>Easy to Use</h2>
            <p>Interface is Simple and Intuitive</p>
            </div>
        </div>
      </section>
      <footer className="footer-section">
        <p>&copy; 2025 My Landing Page. All rights reserved.</p>
      </footer>
    </div>
    
  );
}

export default Home;