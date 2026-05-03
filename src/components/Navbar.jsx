import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={navbarStyle}
    >
      <div className="container" style={navContainerStyle}>
        <Link to="/" style={logoStyle}>
          Mind<span style={logoPulseStyle}>Pulse</span>
        </Link>
        
        <div style={navLinksStyle} className="nav-desktop">
          <a href="#features" className="nav-link-premium">Features</a>
          <a href="#about" className="nav-link-premium">About</a>
          <Link to="/login" className="nav-link-premium">Login</Link>
        </div>
        
        <div style={navActionStyle}>
          <Link to="/login" className="btn-primary" style={getStartedBtnStyle}>
            Get Started
          </Link>
        </div>
      </div>
    </motion.nav>
  );
};

const navbarStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  height: '80px',
  display: 'flex',
  alignItems: 'center',
  zIndex: 1000,
  background: 'rgba(2, 2, 5, 0.6)',
  backdropFilter: 'blur(20px) saturate(180%)',
  borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
};

const navContainerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
};

const logoStyle = {
  fontSize: 'clamp(1.2rem, 4vw, 1.75rem)',
  fontWeight: '800',
  letterSpacing: '-0.04em',
  color: '#fff',
  fontFamily: 'var(--font-heading)',
};

const logoPulseStyle = {
  background: 'linear-gradient(135deg, #7C3AED, #22C55E)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const navLinksStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '2.5rem',
};

const navActionStyle = {
  display: 'flex',
  alignItems: 'center',
};

const getStartedBtnStyle = {
  padding: '10px 24px',
  fontSize: '0.9rem',
};

// CSS for hiding desktop links on mobile
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @media (max-width: 768px) {
    .nav-desktop {
      display: none !important;
    }
  }
`;
document.head.appendChild(styleTag);

export default Navbar;
