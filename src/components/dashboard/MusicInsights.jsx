import React from 'react';

const MusicInsights = () => {
  return (
    <div className="glass-card" style={cardStyle}>
      <h3 style={titleStyle}>Focus Audio</h3>
      
      <div style={nowPlayingStyle}>
        <div style={artStyle}>🎵</div>
        <div style={infoStyle}>
          <p style={trackStyle}>Deep Focus - Beta Waves</p>
          <span style={artistStyle}>MindPulse Originals</span>
        </div>
      </div>
      
      <div style={statsStyle}>
        <div style={statBoxStyle}>
          <span style={statValStyle}>2.4h</span>
          <span style={statLabelStyle}>Today</span>
        </div>
        <div style={statBoxStyle}>
          <span style={statValStyle}>85%</span>
          <span style={statLabelStyle}>Focus Index</span>
        </div>
      </div>
      
      <p style={insightStyle}>"Your Pulse shows high synchronization during late hours. Try morning sessions for cognitive balance."</p>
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
  marginBottom: '2rem',
  color: 'var(--text-muted)',
};

const nowPlayingStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
  padding: '1rem',
  background: 'rgba(255,255,255,0.03)',
  borderRadius: '16px',
  marginBottom: '2rem',
};

const artStyle = {
  width: '44px',
  height: '44px',
  borderRadius: '10px',
  background: 'var(--primary-gradient)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '1.2rem',
};

const infoStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const trackStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
};

const artistStyle = {
  fontSize: '0.75rem',
  opacity: 0.5,
};

const statsStyle = {
  display: 'flex',
  gap: '2rem',
  marginBottom: '2rem',
};

const statBoxStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const statValStyle = {
  fontSize: '1.25rem',
  fontWeight: '800',
};

const statLabelStyle = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
};

const insightStyle = {
  fontSize: '0.85rem',
  fontStyle: 'italic',
  color: 'var(--text-muted)',
  lineHeight: '1.4',
  marginTop: 'auto',
  borderLeft: '2px solid var(--primary)',
  paddingLeft: '1rem',
};

export default MusicInsights;
