import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        className="menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        ☰
      </button>
      
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="logo">
          <img src="/spotify-logo.png" alt="Spotify" />
        </div>
        
        <ul className="nav-links">
          <li>
            <Link to="/" onClick={() => setIsOpen(false)}>
              <i className="fas fa-home"></i>
              <span>Home</span>
            </Link>
          </li>
          <li>
            <Link to="/search" onClick={() => setIsOpen(false)}>
              <i className="fas fa-search"></i>
              <span>Search</span>
            </Link>
          </li>
          <li>
            <Link to="/library" onClick={() => setIsOpen(false)}>
              <i className="fas fa-book"></i>
              <span>Your Library</span>
            </Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Sidebar; 