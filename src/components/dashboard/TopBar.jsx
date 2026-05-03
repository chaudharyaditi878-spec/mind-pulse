import React from 'react';
import { Link } from 'react-router-dom';

const TopBar = ({ onFocusClick }) => {
  return (
    <header style={topBarStyle}>
      <div style={welcomeStyle}>
        <h2 style={titleStyle}>Good Morning, Sarah 👋</h2>
        <p style={subtitleStyle}>May 3rd, 2026 • <span style={highlightTextStyle}>Week 5 of Semester</span></p>
      </div>
      
      <div style={actionStyle}>
        <Link to="/check-in">
          <button className="btn-secondary" style={secondaryBtnStyle}>Log Today</button>
        </Link>
        <button 
          className="btn-primary" 
          style={primaryBtnStyle}
          onClick={onFocusClick}
        >
          Focus Mode
        </button>
        
        <div style={dividerStyle}></div>
        
        <button style={iconBtnStyle}>🔔</button>
        <button style={iconBtnStyle}>🌙</button>
      </div>
    </header>
  );
};

const topBarStyle = {
  height: '100px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 1rem',
  background: 'transparent',
  position: 'relative',
  zIndex: 10,
  marginBottom: '1rem',
};

const welcomeStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
};

const titleStyle = {
  fontSize: '1.6rem',
  fontWeight: '600',
  color: '#fff',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.02em',
};

const subtitleStyle = {
  fontSize: '0.9rem',
  color: 'var(--text-muted)',
};

const highlightTextStyle = {
  color: 'var(--primary)',
  fontWeight: '600',
};

const actionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const primaryBtnStyle = {
  padding: '12px 24px',
  fontSize: '0.9rem',
  fontWeight: '600',
  background: 'var(--secondary)', // Green for Focus Mode
  boxShadow: '0 10px 20px -5px rgba(34, 197, 94, 0.3)',
};

const secondaryBtnStyle = {
  padding: '12px 24px',
  fontSize: '0.9rem',
  fontWeight: '600',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
};

const dividerStyle = {
  width: '1px',
  height: '30px',
  background: 'rgba(255, 255, 255, 0.1)',
  margin: '0 0.5rem',
};

const iconBtnStyle = {
  width: '44px',
  height: '44px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.2rem',
  cursor: 'pointer',
};

export default TopBar;
