import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={logo} alt="Portfolio Logo" width={32} height={32} />
            <span style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text)' }}>Agaba Eldon</span>
          </div>
          <nav className="nav" onClick={() => setOpen(false)}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </header>
      
      {/* Side Menu Overlay */}
      {open && (
        <div className="side-menu-overlay" onClick={() => setOpen(false)}>
          <div className="side-menu" onClick={(e) => e.stopPropagation()}>
            <div className="side-menu-header">
              <div className="brand" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <img src={logo} alt="Portfolio Logo" width={28} height={28} />
                <span style={{ fontSize: '1.1rem', fontWeight: '700', color: 'var(--text)' }}>Agaba Eldon</span>
              </div>
              <button className="close-btn" onClick={() => setOpen(false)} aria-label="Close menu">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <nav className="side-menu-nav">
              <Link to="/" onClick={() => setOpen(false)}>Home</Link>
              <Link to="/about" onClick={() => setOpen(false)}>About</Link>
              <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>
              <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;


