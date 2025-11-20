// src/components/Footer.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Udemy Business</h4>
            <Link to="/">Teach on Udemy</Link>
            <Link to="/">Get the app</Link>
            <Link to="/">About us</Link>
            <Link to="/">Contact us</Link>
          </div>
          
          <div className="footer-section">
            <h4>Careers</h4>
            <Link to="/">Blog</Link>
            <Link to="/">Help and Support</Link>
            <Link to="/">Affiliate</Link>
            <Link to="/">Investors</Link>
          </div>
          
          <div className="footer-section">
            <h4>Terms</h4>
            <Link to="/">Privacy policy</Link>
            <Link to="/">Cookie settings</Link>
            <Link to="/">Sitemap</Link>
            <Link to="/">Accessibility statement</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-logo">
            <span className="logo-text">Udemy</span>
          </div>
          <div className="footer-copyright">
            © 2024 Udemy, Inc.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;