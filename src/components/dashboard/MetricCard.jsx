import React from 'react';
import { motion } from 'framer-motion';

const MetricCard = ({ icon, value, label, subtext, color }) => {
  return (
    <motion.div 
      whileHover={{ y: -5, boxShadow: `0 15px 30px -10px rgba(0,0,0,0.5), 0 0 20px ${color}15` }}
      className="glass-card" 
      style={{...cardStyle, borderTop: `3px solid ${color}`}}
    >
      <div style={iconWrapperStyle}>
        <span style={iconStyle}>{icon}</span>
      </div>
      <div style={contentStyle}>
        <h4 style={valueStyle}>{value}</h4>
        <p style={labelStyle}>{label}</p>
        <p style={subtextStyle}>{subtext}</p>
      </div>
    </motion.div>
  );
};

const cardStyle = {
  flex: '1 1 200px',
  padding: '1.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  background: 'rgba(15, 23, 42, 0.4)',
  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
};

const iconWrapperStyle = {
  width: '36px',
  height: '36px',
  borderRadius: '8px',
  background: 'rgba(255, 255, 255, 0.03)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const iconStyle = {
  fontSize: '1.2rem',
};

const contentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
};

const valueStyle = {
  fontSize: '1.75rem',
  fontWeight: '800',
  color: '#fff',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.02em',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const subtextStyle = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  opacity: 0.6,
};

export default MetricCard;
