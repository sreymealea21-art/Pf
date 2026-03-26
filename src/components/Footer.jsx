import React from 'react';
import '../assets/styling/Footer.scss';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>© 2026 Thoeurng Sreymealea — Crafted with intention</p>
        <p className="footer-quote">“It’s about the journey, not the destination”</p>
        <p className="footer-tech">
          <i className="fas fa-code"></i> Fullstack Engineer | React · Node · AI Explorer
        </p>
      </div>
    </footer>
  );
};

export default Footer;