import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-background"></div>
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="meta">META</span>
              <span className="rack">RACK</span>
            </h1>
            <h2 className="hero-subtitle">مستشار هندسة ميكانيكية</h2>
            <p className="hero-description">
              أكثر من 18 سنة من الخبرة في أنظمة التخزين والتصميم الميكانيكي والتحليل الهندسي والماكينات المتقدمة
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">تواصل معنا</button>
              <button className="btn btn-secondary">اعرف أكثر</button>
            </div>
          </div>
          <div className="hero-image">
            <img src="/project_assets/profile.png" alt="Eng. Amr Taha" className="profile-image" />
          </div>
        </div>
      </div>
    </section>
  );
}
