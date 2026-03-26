import React from 'react';
import imagePf from'../assets/png/Unstoppable.png'
import '../assets/styling/Hero.scss';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-code"></i> IT Engineering 
          </div>
          <h1>Thoeurng Sreymealea</h1>
          <div className="hero-quote">
            <i className="fas fa-quote-left quote-icon"></i>
            Life may be a meandering path but don't worry about it, rather enjoy it. 
            It is about the journey, not the destination so explore all that comes your way, 
            learn and grow from it, for this journey only happens once. Is not about finding 
            yourself it's about creating yourself.
          </div>
          <p className="hero-description">
            🎓 Dedicated IT Engineering student at <strong>Royal University of Phnom Penh</strong>. 
            Full-stack developer with a passion for AI research, building impactful web & mobile platforms. 
            Student Ambassador & volunteer.
          </p>
          <a href="#contact" className="btn-primary">
            <i className="fas fa-paper-plane"></i> Get in touch
          </a>
        </div>
         <div className="hero-image">
          <div className="avatar-circle">
            <img src={imagePf} alt="Thoeurng Sreymealea" className="avatar-image" />
            <div className="avatar-overlay"></div>
          </div>
          <div className="avatar-decoration">
            <div className="decoration-circle"></div>
            <div className="decoration-dots"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;