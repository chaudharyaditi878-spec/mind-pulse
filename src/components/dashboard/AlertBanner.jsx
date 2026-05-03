import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AlertBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          style={bannerStyle}
        >
          <div style={contentStyle}>
            <span style={iconStyle}>⚠️</span>
            <p style={textStyle}>Your stress has been <span style={{ fontWeight: '800' }}>Moderate</span> for 3 days. Consider scheduling extra breaks today.</p>
          </div>
          <button onClick={() => setIsVisible(false)} style={closeBtnStyle}>✕</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const bannerStyle = {
  background: 'rgba(245, 158, 11, 0.15)', // Soft Amber
  border: '1px solid rgba(245, 158, 11, 0.3)',
  borderRadius: '16px',
  padding: '1.25rem 1.5rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '2rem',
  backdropFilter: 'blur(10px)',
};

const contentStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const iconStyle = {
  fontSize: '1.2rem',
};

const textStyle = {
  fontSize: '0.95rem',
  color: '#F59E0B',
  fontWeight: '500',
};

const closeBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: '#F59E0B',
  fontSize: '1rem',
  cursor: 'pointer',
  opacity: 0.6,
  padding: '5px',
};

export default AlertBanner;
