import React from 'react';

const TasksCard = () => {
  const tasks = [
    { id: 1, title: 'Neural Network Review', time: '10:00 AM', done: true },
    { id: 2, title: 'Cognitive Psychology Lab', time: '1:30 PM', done: false },
    { id: 3, title: 'Mindfulness Session', time: '4:00 PM', done: false },
  ];

  return (
    <div className="glass-card" style={cardStyle}>
      <h3 style={titleStyle}>Today's Focus</h3>
      <div style={listStyle}>
        {tasks.map(task => (
          <div key={task.id} style={taskStyle}>
            <div style={{...checkboxStyle, ...(task.done ? checkedStyle : {})}}>
              {task.done && '✓'}
            </div>
            <div style={textWrapperStyle}>
              <p style={{...taskTitleStyle, ...(task.done ? strikethroughStyle : {})}}>{task.title}</p>
              <span style={timeStyle}>{task.time}</span>
            </div>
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
  gap: '1.25rem',
};

const taskStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const checkboxStyle = {
  width: '22px',
  height: '22px',
  borderRadius: '6px',
  border: '1.5px solid rgba(255,255,255,0.1)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.75rem',
  color: '#fff',
  transition: 'var(--transition)',
  cursor: 'pointer',
};

const checkedStyle = {
  background: 'var(--primary)',
  borderColor: 'var(--primary)',
};

const textWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
};

const taskTitleStyle = {
  fontSize: '0.95rem',
  fontWeight: '600',
};

const strikethroughStyle = {
  textDecoration: 'line-through',
  opacity: 0.5,
};

const timeStyle = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
};

export default TasksCard;
