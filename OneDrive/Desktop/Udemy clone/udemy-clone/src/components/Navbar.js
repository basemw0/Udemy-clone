// src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-text">Udemy</span>
        </Link>
        
        <div className="nav-search">
          <input 
            type="text" 
            placeholder="Search for anything"
            className="search-input"
          />
        </div>
        
        <div className="nav-links">
          <Link to="/" className="nav-link">Categories</Link>
          <Link to="/" className="nav-link">Teach on Udemy</Link>
          <Link to="/login" className="nav-link">Log in</Link>
          <Link to="/" className="nav-link btn btn-secondary">Sign up</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;