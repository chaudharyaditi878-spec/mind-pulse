import React from 'react';
import { motion } from 'framer-motion';

const AnalyticsSnapshot = () => {
  const data = [40, 55, 45, 70, 65, 80, 68];
  const max = Math.max(...data);

  return (
    <div className="glass-card" style={cardStyle}>
      <h3 style={titleStyle}>Stress Trend</h3>
      
      <div style={chartWrapperStyle}>
        {data.map((val, i) => (
          <div key={i} style={colStyle}>
            <motion.div 
              initial={{ height: 0 }}
              animate={{ height: `${(val / max) * 100}%` }}
              transition={{ duration: 1, delay: i * 0.1 }}
              style={{
                ...barStyle,
                background: val > 65 ? 'var(--secondary)' : 'var(--primary)'
              }}
            />
            <span style={dayLabelStyle}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const cardStyle = {
  padding: '2rem',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
};

const titleStyle = {
  fontSize: '1.1rem',
  fontWeight: '700',
  marginBottom: '3rem',
  color: 'var(--text-muted)',
};

const chartWrapperStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-end',
  height: '120px',
  padding: '0 0.5rem',
  marginTop: 'auto',
};

const colStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
  height: '100%',
  justifyContent: 'flex-end',
};

const barStyle = {
  width: '12px',
  borderRadius: '6px',
  opacity: 0.8,
};

const dayLabelStyle = {
  fontSize: '0.65rem',
  fontWeight: '800',
  color: 'var(--text-muted)',
};

export default AnalyticsSnapshot;
