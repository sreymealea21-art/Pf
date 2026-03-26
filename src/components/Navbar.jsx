import React, { useState, useEffect } from 'react';
import '../assets/styling/Navbar.scss';
import resumePDF from '../assets/pdf/resume.pdf'; // Import the PDF

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, null, `#${id}`);
    }
  };

  const handleDownloadCV = () => {
    // Create a link to download the imported PDF
    const link = document.createElement('a');
    link.href = resumePDF;
    link.download = 'Thoeurng_Sreymealea_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className="logo">
            T<span className="logo-accent">.</span>SREYMEALEA
          </div>
          
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
          
          <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <a href="#home" onClick={(e) => handleClick(e, 'home')}>Home</a>
            <a href="#about" onClick={(e) => handleClick(e, 'about')}>About</a>
            <a href="#education" onClick={(e) => handleClick(e, 'education')}>Education</a>
            <a href="#projects" onClick={(e) => handleClick(e, 'projects')}>Projects</a>
            <a href="#achievements" onClick={(e) => handleClick(e, 'achievements')}>Achievements</a>
            <a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact</a>
            
            <button className="cv-btn" onClick={handleDownloadCV}>
              <i className="fas fa-download"></i> Download CV
            </button>
          </div>
        </div>
      </nav>
      
      {mobileMenuOpen && (
        <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)}></div>
      )}
    </>
  );
};

export default Navbar;