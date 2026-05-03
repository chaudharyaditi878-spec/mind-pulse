import React from 'react';
import { motion } from 'framer-motion';

const SleepProductivityGraph = () => {
  const data = [
    { day: 'M', sleep: 7, prod: 80 },
    { day: 'T', sleep: 6.5, prod: 70 },
    { day: 'W', sleep: 6, prod: 55 },
    { day: 'T', sleep: 7.5, prod: 90 },
    { day: 'F', sleep: 6.5, prod: 65 },
    { day: 'S', sleep: 6, prod: 50 },
    { day: 'S', sleep: 6.5, prod: 60 },
  ];

  return (
    <div className="glass-card" style={cardStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>Sleep vs Productivity</h3>
        <div style={legendStyle}>
          <div style={legendItemStyle}><span style={{...dotStyle, background: '#3B82F6'}}></span>Sleep (h)</div>
          <div style={legendItemStyle}><span style={{...dotStyle, background: '#22C55E'}}></span>Task %</div>
        </div>
      </div>

      <div style={chartWrapperStyle}>
        {data.map((item, i) => (
          <div key={i} style={barGroupStyle}>
            <div style={barsContainerStyle}>
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${(item.sleep / 8) * 100}%` }}
                transition={{ duration: 1, delay: i * 0.1 }}
                style={{...barStyle, background: '#3B82F6'}} 
              />
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${item.prod}%` }}
                transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                style={{...barStyle, background: '#22C55E'}} 
              />
            </div>
            <span style={dayLabelStyle}>{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const cardStyle = {
  padding: '1.75rem',
  height: '100%',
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
  fontSize: '1.1rem',
  fontWeight: '700',
};

const legendStyle = {
  display: 'flex',
  gap: '1rem',
};

const legendItemStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
};

const dotStyle = {
  width: '8px',
  height: '8px',
  borderRadius: '2px',
};

const chartWrapperStyle = {
  flex: 1,
  display: 'flex',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  padding: '0 0.5rem',
  minHeight: '180px',
};

const barGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem',
  flex: 1,
};

const barsContainerStyle = {
  display: 'flex',
  alignItems: 'flex-end',
  gap: '4px',
  height: '140px',
  width: '100%',
  justifyContent: 'center',
};

const barStyle = {
  width: '10px',
  borderRadius: '4px 4px 0 0',
  opacity: 0.8,
};

const dayLabelStyle = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  fontWeight: '600',
};

export default SleepProductivityGraph;
