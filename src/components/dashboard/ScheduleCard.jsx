import React from 'react';

const ScheduleCard = () => {
  const events = [
    { time: '09:00 AM', title: 'Deep Work: Research Paper', type: 'Focus', color: 'var(--primary)' },
    { time: '11:30 AM', title: 'Mandatory Recovery Break', type: 'Wellness', color: 'var(--secondary)' },
    { time: '01:00 PM', title: 'Cognitive Science Lecture', type: 'Academic', color: '#60A5FA' },
    { time: '03:30 PM', title: 'AI Recommendation: Nature Walk', type: 'Wellness', color: 'var(--secondary)' },
  ];

  return (
    <div className="glass-card" style={cardStyle}>
      <div style={headerStyle}>
        <div>
          <h3 style={titleStyle}>Today's Schedule</h3>
          <p style={subtitleStyle}>Auto-generated based on your stress level</p>
        </div>
      </div>
      
      <div style={listStyle}>
        {events.map((event, i) => (
          <div key={i} style={eventStyle}>
            <div style={timeWrapperStyle}>
              <span style={timeStyle}>{event.time}</span>
            </div>
            <div style={{...contentStyle, borderLeft: `3px solid ${event.color}`}}>
              <p style={eventTitleStyle}>{event.title}</p>
              <span style={typeStyle}>{event.type}</span>
            </div>
          </div>
        ))}
      </div>
      
      <button style={footerBtnStyle}>View Full Schedule →</button>
    </div>
  );
};

const cardStyle = {
  padding: '2rem',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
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

const listStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const eventStyle = {
  display: 'flex',
  gap: '1.5rem',
};

const timeWrapperStyle = {
  width: '70px',
  flexShrink: 0,
};

const timeStyle = {
  fontSize: '0.8rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const contentStyle = {
  flex: 1,
  padding: '0.75rem 1rem',
  background: 'rgba(255, 255, 255, 0.02)',
  borderRadius: '0 12px 12px 0',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
};

const eventTitleStyle = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: '#fff',
};

const typeStyle = {
  fontSize: '0.7rem',
  fontWeight: '700',
  color: 'var(--text-muted)',
  opacity: 0.6,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const footerBtnStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  color: '#fff',
  fontSize: '0.9rem',
  fontWeight: '600',
  cursor: 'pointer',
  marginTop: 'auto',
  transition: 'all 0.3s ease',
};

export default ScheduleCard;
