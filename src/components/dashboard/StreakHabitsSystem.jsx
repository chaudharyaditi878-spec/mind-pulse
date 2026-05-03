import React from 'react';
import { motion } from 'framer-motion';

const StreakHabitsSystem = ({ streakData }) => {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  return (
    <div className="glass-card" style={cardStyle}>
      <div style={headerStyle}>
        <h3 style={titleStyle}>Streak & Habits</h3>
        <div style={pointsStyle}>
          <span style={pointsValStyle}>{streakData.points}</span>
          <span style={pointsLabelStyle}>PTS</span>
        </div>
      </div>

      <div style={streakGridStyle}>
        {days.map((day, i) => (
          <div key={i} style={dayGroupStyle}>
            <div style={{
              ...indicatorStyle,
              background: streakData.history[i] ? 'var(--secondary)' : 'rgba(255,255,255,0.05)',
              boxShadow: streakData.history[i] ? '0 0 10px var(--secondary)' : 'none'
            }}>
              {streakData.history[i] && '✓'}
            </div>
            <span style={dayNameStyle}>{day}</span>
          </div>
        ))}
      </div>

      <div style={progressContainerStyle}>
        <div style={progressHeaderStyle}>
          <span style={progressLabelStyle}>Weekly Goal Progress</span>
          <span style={progressValStyle}>{streakData.weekly_progress}%</span>
        </div>
        <div style={progressBgStyle}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${streakData.weekly_progress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={progressFillStyle} 
          />
        </div>
      </div>
    </div>
  );
};

const cardStyle = {
  padding: '1.75rem',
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

const pointsStyle = {
  display: 'flex',
  alignItems: 'baseline',
  gap: '4px',
};

const pointsValStyle = {
  fontSize: '1.25rem',
  fontWeight: '800',
  color: 'var(--secondary)',
};

const pointsLabelStyle = {
  fontSize: '0.7rem',
  fontWeight: '700',
  opacity: 0.5,
};

const streakGridStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  gap: '0.5rem',
};

const dayGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '0.75rem',
};

const indicatorStyle = {
  width: '32px',
  height: '32px',
  borderRadius: '10px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.85rem',
  fontWeight: '800',
  color: '#000',
};

const dayNameStyle = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  fontWeight: '600',
};

const progressContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const progressHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
};

const progressLabelStyle = {
  fontSize: '0.8rem',
  color: 'var(--text-muted)',
};

const progressValStyle = {
  fontSize: '0.8rem',
  fontWeight: '700',
};

const progressBgStyle = {
  height: '6px',
  background: 'rgba(255,255,255,0.05)',
  borderRadius: '100px',
  overflow: 'hidden',
};

const progressFillStyle = {
  height: '100%',
  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
  borderRadius: '100px',
};

export default StreakHabitsSystem;
