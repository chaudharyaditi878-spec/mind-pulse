import React from 'react';

const AIRecommendations = () => {
  const recommendations = [
    { text: "Reduce workload today to balance cortisol.", type: "Work" },
    { text: "Take a 10-min nature walk for recovery.", type: "Wellness" },
  ];

  return (
    <div className="glass-card" style={cardStyle}>
      <h3 style={titleStyle}>AI Suggestions</h3>
      <div style={listStyle}>
        {recommendations.map((rec, i) => (
          <div key={i} style={recStyle}>
            <div style={typeBadgeStyle}>{rec.type}</div>
            <p style={textStyle}>{rec.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const cardStyle = {
  padding: '2rem',
  height: '100%',
};

const titleStyle = {
  fontSize: '1.1rem',
  fontWeight: '700',
  marginBottom: '2rem',
  color: 'var(--text-muted)',
};

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const recStyle = {
  padding: '1.25rem',
  borderRadius: '16px',
  background: 'rgba(255,255,255,0.02)',
  border: '1px solid rgba(255,255,255,0.04)',
};

const typeBadgeStyle = {
  fontSize: '0.65rem',
  fontWeight: '800',
  color: 'var(--primary)',
  marginBottom: '0.5rem',
  letterSpacing: '0.05em',
};

const textStyle = {
  fontSize: '0.9rem',
  lineHeight: '1.5',
  fontWeight: '500',
};

export default AIRecommendations;
