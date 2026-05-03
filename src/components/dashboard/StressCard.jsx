import React from 'react';
import { motion } from 'framer-motion';

const StressCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card" 
      style={cardStyle}
    >
      <div style={headerStyle}>
        <h3 style={titleStyle}>Mental Load Index</h3>
        <span style={badgeStyle}>ELEVATED</span>
      </div>
      
      <div style={contentStyle}>
        <div style={visualSideStyle}>
          <svg width="160" height="160" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
            <motion.circle 
              cx="50" cy="50" r="45" 
              fill="none" 
              stroke="url(#gradient)" 
              strokeWidth="8" 
              strokeDasharray="283"
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 * (1 - 0.68) }}
              transition={{ duration: 2, ease: "easeOut" }}
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>
          <div style={scoreWrapperStyle}>
            <span style={scoreStyle}>68</span>
            <span style={totalStyle}>/100</span>
          </div>
        </div>
        
        <div style={textSideStyle}>
          <h4 style={statusStyle}>Medium Stress detected</h4>
          <p style={descStyle}>Your cortisol patterns suggest a slight elevation. Consider the "Box Breathing" exercise.</p>
        </div>
      </div>
    </motion.div>
  );
};

const cardStyle = {
  gridColumn: '1 / -1',
  padding: '2.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const titleStyle = {
  fontSize: '1.2rem',
  fontWeight: '700',
  color: 'var(--text-muted)',
};

const badgeStyle = {
  padding: '6px 12px',
  borderRadius: '100px',
  background: 'rgba(168, 85, 247, 0.15)',
  color: 'var(--secondary)',
  fontSize: '0.7rem',
  fontWeight: '800',
  letterSpacing: '0.1em',
};

const contentStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '4rem',
  flexWrap: 'wrap',
};

const visualSideStyle = {
  position: 'relative',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const scoreWrapperStyle = {
  position: 'absolute',
  textAlign: 'center',
};

const scoreStyle = {
  fontSize: '2.5rem',
  fontWeight: '900',
  display: 'block',
  lineHeight: '1',
};

const totalStyle = {
  fontSize: '0.8rem',
  opacity: 0.5,
};

const textSideStyle = {
  maxWidth: '400px',
};

const statusStyle = {
  fontSize: '1.5rem',
  fontWeight: '700',
  marginBottom: '0.75rem',
};

const descStyle = {
  fontSize: '1rem',
  color: 'var(--text-muted)',
  lineHeight: '1.6',
};

export default StressCard;
