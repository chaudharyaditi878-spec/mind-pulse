import React from 'react';

const Footer = () => {
  return (
    <footer style={footerStyle}>
      <div className="container" style={footerGridStyle} className="footer-grid">
        <div style={brandColStyle}>
          <h2 style={logoStyle}>Mind<span style={accentStyle}>Pulse</span></h2>
          <p style={taglineStyle}>Stay Ahead of Stress. An AI-powered student wellness and productivity platform.</p>
        </div>
        
        <div style={linksColStyle}>
          <a href="#" style={linkStyle}>Privacy</a>
          <a href="#" style={linkStyle}>Terms</a>
          <a href="#" style={linkStyle}>Docs</a>
        </div>
        
        <div style={socialColStyle}>
          <a href="#" style={iconLinkStyle}>Twitter</a>
          <a href="#" style={iconLinkStyle}>GitHub</a>
        </div>
      </div>
      <div style={bottomBarStyle}>
        <p>© 2026 MindPulse AI. Crafted for Calm Productivity.</p>
      </div>
    </footer>
  );
};

const footerStyle = {
  padding: '60px 0 30px',
  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
  background: 'rgba(2, 2, 5, 0.8)',
};

const footerGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
  gap: '3rem',
  marginBottom: '3rem',
};

const brandColStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const logoStyle = {
  fontSize: '1.25rem',
  fontWeight: '800',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.04em',
};

const accentStyle = {
  background: 'linear-gradient(135deg, #7C3AED, #22C55E)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const taglineStyle = {
  color: 'var(--text-muted)',
  maxWidth: '300px',
  fontSize: '0.85rem',
  lineHeight: '1.5',
};

const linksColStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const linkStyle = {
  color: 'var(--text-muted)',
  fontSize: '0.85rem',
  transition: 'var(--transition)',
};

const socialColStyle = {
  display: 'flex',
  gap: '1.5rem',
};

const iconLinkStyle = {
  color: 'var(--text-muted)',
  fontSize: '0.85rem',
  fontWeight: '600',
};

const bottomBarStyle = {
  textAlign: 'center',
  color: 'var(--text-muted)',
  fontSize: '0.75rem',
  paddingTop: '30px',
  borderTop: '1px solid rgba(255, 255, 255, 0.03)',
};

export default Footer;
