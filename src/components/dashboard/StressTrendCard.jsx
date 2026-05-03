import React from 'react';
import { motion } from 'framer-motion';

const StressTrendCard = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  return (
    <div className="glass-card" style={cardStyle}>
      <div style={headerStyle}>
        <div>
          <h3 style={titleStyle}>Stress Trend — This Week</h3>
          <p style={subtitleStyle}>Daily stress score (0–100)</p>
        </div>
        <div style={legendStyle}>
          <div style={legendItemStyle}><span style={{...dotStyle, background: 'var(--secondary)'}}></span>Low</div>
          <div style={legendItemStyle}><span style={{...dotStyle, background: '#F59E0B'}}></span>Mod</div>
          <div style={legendItemStyle}><span style={{...dotStyle, background: '#EF4444'}}></span>High</div>
        </div>
      </div>
      
      <div style={chartPlaceholderStyle}>
        <svg width="100%" height="100%" viewBox="0 0 400 150" preserveAspectRatio="none">
          <motion.path 
            d="M0,100 Q50,80 100,110 T200,90 T300,120 T400,70"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
          </defs>
        </svg>
        <div style={xAxisStyle}>
          {days.map(day => <span key={day} style={xLabelStyle}>{day}</span>)}
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  padding: '2rem',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
};

const titleStyle = {
  fontSize: '1.25rem',
  fontWeight: '700',
  color: '#fff',
  marginBottom: '0.25rem',
};

const subtitleStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
};

const legendStyle = {
  display: 'flex',
  gap: '1rem',
};

const legendItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
};

const dotStyle = {
  width: '8px',
  height: '8px',
  borderRadius: '50%',
};

const chartPlaceholderStyle = {
  flex: 1,
  minHeight: '200px',
  position: 'relative',
  padding: '0 1rem',
};

const xAxisStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '1.5rem',
};

const xLabelStyle = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  opacity: 0.5,
};

export default StressTrendCard;
