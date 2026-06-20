import React, { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ scrollY }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setIsScrolled(scrollY > 50);
  }, [scrollY]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <img src="/project_assets/logo.png" alt="META RACK Logo" className="logo" />
            <span className="brand-name">META RACK</span>
          </div>

          <button className="hamburger" onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <a href="#about" onClick={handleNavClick}>عن</a>
            <a href="#services" onClick={handleNavClick}>الخدمات</a>
            <a href="#portfolio" onClick={handleNavClick}>المشاريع</a>
            <a href="#contact" onClick={handleNavClick}>تواصل</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
