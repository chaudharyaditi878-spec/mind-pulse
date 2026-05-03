import React from 'react';
import { motion } from 'framer-motion';

const RecommendationEngine = ({ recommendations }) => {
  return (
    <div style={containerStyle}>
      <p style={headerStyle}>AI RECOMMENDATIONS</p>
      <div style={listStyle}>
        {recommendations.map((rec, i) => (
          <motion.div 
            key={rec.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.2 }}
            style={{
              ...recCardStyle,
              borderLeft: `3px solid ${
                rec.type === 'warning' ? '#F59E0B' : 
                rec.type === 'danger' ? '#EF4444' : '#3B82F6'
              }`
            }}
          >
            <div style={contentStyle}>
              <p style={textStyle}>{rec.text}</p>
              <button style={actionBtnStyle}>{rec.action}</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const containerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const headerStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  letterSpacing: '0.15em',
  color: 'rgba(255, 255, 255, 0.3)',
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const recCardStyle = {
  padding: '1.25rem',
  background: 'rgba(255, 255, 255, 0.02)',
  borderRadius: '0 12px 12px 0',
  backdropFilter: 'blur(10px)',
};

const contentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const textStyle = {
  fontSize: '0.9rem',
  lineHeight: '1.5',
  color: 'rgba(255, 255, 255, 0.8)',
};

const actionBtnStyle = {
  alignSelf: 'flex-start',
  background: 'transparent',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: '#fff',
  fontSize: '0.75rem',
  padding: '6px 12px',
  borderRadius: '8px',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

export default RecommendationEngine;
