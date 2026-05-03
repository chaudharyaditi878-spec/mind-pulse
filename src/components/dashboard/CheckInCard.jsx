import React, { useState } from 'react';

const CheckInCard = () => {
  const [mood, setMood] = useState(3);
  
  const emojis = ['😔', '😐', '😊', '😁', '🤩'];

  return (
    <div className="glass-card" style={cardStyle}>
      <h3 style={titleStyle}>Daily Pulse</h3>
      <p style={labelStyle}>How's your headspace?</p>
      
      <div style={emojiRowStyle}>
        {emojis.map((emoji, i) => (
          <button 
            key={i} 
            onClick={() => setMood(i)}
            style={{
              ...emojiBtnStyle,
              ...(mood === i ? activeEmojiStyle : {})
            }}
          >
            {emoji}
          </button>
        ))}
      </div>
      
      <div style={energyStyle}>
        <p style={labelStyle}>Energy Level</p>
        <input 
          type="range" 
          min="1" 
          max="5" 
          step="1" 
          style={rangeStyle}
          className="custom-range"
        />
        <div style={rangeLabelsStyle}>
          <span>Low</span>
          <span>High</span>
        </div>
      </div>
      
      <button className="btn-primary" style={{ width: '100%', marginTop: 'auto' }}>Submit Check-in</button>
    </div>
  );
};

const cardStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
};

const titleStyle = {
  fontSize: '1.1rem',
  fontWeight: '700',
  marginBottom: '1rem',
  color: 'var(--text-muted)',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '600',
  marginBottom: '1.25rem',
};

const emojiRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '2.5rem',
};

const emojiBtnStyle = {
  fontSize: '1.5rem',
  width: '44px',
  height: '44px',
  borderRadius: '12px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(255,255,255,0.05)',
  cursor: 'pointer',
  transition: 'var(--transition)',
};

const activeEmojiStyle = {
  background: 'rgba(99, 102, 241, 0.2)',
  borderColor: 'var(--primary)',
  transform: 'scale(1.1)',
};

const energyStyle = {
  marginBottom: '2.5rem',
};

const rangeStyle = {
  width: '100%',
  cursor: 'pointer',
  accentColor: 'var(--primary)',
};

const rangeLabelsStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '0.5rem',
  fontSize: '0.7rem',
  opacity: 0.5,
};

export default CheckInCard;
