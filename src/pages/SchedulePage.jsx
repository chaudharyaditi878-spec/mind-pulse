import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import { generateSchedule } from '../services/dataService';

const SchedulePage = () => {
  const [stressScore, setStressScore] = useState(68); // Mocked from dataService
  const [preferences, setPreferences] = useState({
    wakeTime: '06:30',
    sleepTarget: '8h',
    breakStyle: 'Deep Work (50/10)',
    exercise: true,
    meals: true
  });
  
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    setSchedule(generateSchedule(stressScore, preferences));
  }, [stressScore, preferences]);

  const handleRegenerate = () => {
    // Simulate re-fetching data and regenerating
    setSchedule(generateSchedule(stressScore, preferences));
  };

  const getTips = () => {
    if (stressScore > 70) return [
      "Focus on fewer tasks today",
      "Take longer breaks",
      "Prioritize mental recovery"
    ];
    if (stressScore > 30) return [
      "Balance focus with breaks",
      "Avoid overloading yourself",
      "Stay consistent"
    ];
    return [
      "This is your peak productivity window!",
      "Tackle your hardest subjects first",
      "Set a new personal record today"
    ];
  };

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainStyle}>
        <div style={containerStyle}>
          <header style={headerStyle}>
            <div>
              <h1 style={titleStyle}>Smart Schedule 📅</h1>
              <p style={subtitleStyle}>AI-generated plan tailored to your stress level</p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleRegenerate}
              style={regenBtnStyle}
            >
              Regenerate
            </motion.button>
          </header>

          <div style={gridStyle}>
            {/* Left Column: Schedule */}
            <div style={columnStyle}>
              <section className="glass-card" style={scheduleCardStyle}>
                <div style={scheduleHeaderStyle}>
                  <h3 style={sectionTitleStyle}>Today’s Optimized Schedule</h3>
                  <div style={statusTagStyle}>
                    {stressScore > 70 ? 'LIGHT MODE' : stressScore > 30 ? 'BALANCED' : 'HIGH PRODUCTIVITY'}
                  </div>
                </div>
                <div style={scheduleListStyle}>
                  {schedule.map((block, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      style={blockStyle}
                    >
                      <div style={timeWrapperStyle}>
                        <span style={timeStyle}>{block.time}</span>
                      </div>
                      <div style={blockContentStyle}>
                        <div style={blockTopRowStyle}>
                          <span style={activityStyle}>{block.activity}</span>
                          <span style={{...tagStyle, color: block.color, borderColor: `${block.color}40`}}>
                            {block.tag}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column: Settings & Tips */}
            <div style={columnStyle}>
              <section className="glass-card" style={settingsCardStyle}>
                <h3 style={sectionTitleStyle}>Schedule Settings</h3>
                <div style={settingsListStyle}>
                  <div style={settingItemStyle}>
                    <label style={labelStyle}>Wake Time</label>
                    <input 
                      type="time" 
                      value={preferences.wakeTime}
                      onChange={(e) => setPreferences({...preferences, wakeTime: e.target.value})}
                      style={inputStyle}
                    />
                  </div>
                  <div style={settingItemStyle}>
                    <label style={labelStyle}>Sleep Target</label>
                    <select 
                      value={preferences.sleepTarget}
                      onChange={(e) => setPreferences({...preferences, sleepTarget: e.target.value})}
                      style={inputStyle}
                    >
                      <option>6h</option>
                      <option>7h</option>
                      <option>8h</option>
                      <option>9h</option>
                    </select>
                  </div>
                  <div style={settingItemStyle}>
                    <label style={labelStyle}>Break Style</label>
                    <select 
                      value={preferences.breakStyle}
                      onChange={(e) => setPreferences({...preferences, breakStyle: e.target.value})}
                      style={inputStyle}
                    >
                      <option>Pomodoro (25/5)</option>
                      <option>Deep Work (50/10)</option>
                      <option>Custom</option>
                    </select>
                  </div>
                  <div style={toggleRowStyle}>
                    <label style={labelStyle}>Include exercise block</label>
                    <input 
                      type="checkbox" 
                      checked={preferences.exercise}
                      onChange={(e) => setPreferences({...preferences, exercise: e.target.checked})}
                    />
                  </div>
                  <div style={toggleRowStyle}>
                    <label style={labelStyle}>Meal reminders</label>
                    <input 
                      type="checkbox" 
                      checked={preferences.meals}
                      onChange={(e) => setPreferences({...preferences, meals: e.target.checked})}
                    />
                  </div>
                </div>
              </section>

              <section className="glass-card" style={{...settingsCardStyle, background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)'}}>
                <h3 style={sectionTitleStyle}>Study Tips 💡</h3>
                <div style={tipsListStyle}>
                  {getTips().map((tip, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={tipItemStyle}
                    >
                      <span style={tipIconStyle}>✦</span>
                      <p style={tipTextStyle}>{tip}</p>
                    </motion.div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const layoutStyle = {
  display: 'flex',
  minHeight: '100vh',
  background: '#020205',
  color: '#fff',
};

const mainStyle = {
  flex: 1,
  marginLeft: '280px',
  padding: '3rem 2rem',
};

const containerStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
  marginBottom: '3rem',
};

const titleStyle = {
  fontSize: '2.25rem',
  fontWeight: '800',
  marginBottom: '0.5rem',
};

const subtitleStyle = {
  color: 'var(--text-muted)',
  fontSize: '1rem',
};

const regenBtnStyle = {
  padding: '12px 24px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  color: '#fff',
  fontSize: '0.9rem',
  fontWeight: '600',
  cursor: 'pointer',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: '1.2fr 0.8fr',
  gap: '2.5rem',
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
};

const scheduleCardStyle = {
  padding: '2.5rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const scheduleHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const sectionTitleStyle = {
  fontSize: '1.2rem',
  fontWeight: '700',
};

const statusTagStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  letterSpacing: '0.1em',
  padding: '6px 12px',
  borderRadius: '100px',
  background: 'rgba(124, 58, 237, 0.1)',
  color: 'var(--secondary)',
};

const scheduleListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const blockStyle = {
  display: 'flex',
  gap: '2rem',
  padding: '1.25rem',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.02)',
  transition: 'all 0.3s ease',
  cursor: 'default',
};

const timeWrapperStyle = {
  width: '80px',
  display: 'flex',
  alignItems: 'center',
};

const timeStyle = {
  fontSize: '0.85rem',
  fontWeight: '700',
  color: 'var(--text-muted)',
};

const blockContentStyle = {
  flex: 1,
};

const blockTopRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const activityStyle = {
  fontSize: '1rem',
  fontWeight: '600',
};

const tagStyle = {
  fontSize: '0.7rem',
  fontWeight: '700',
  padding: '4px 8px',
  borderRadius: '6px',
  border: '1px solid',
  background: 'rgba(255, 255, 255, 0.03)',
};

const settingsCardStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const settingsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
};

const settingItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const inputStyle = {
  padding: '12px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: '#fff',
  fontSize: '0.9rem',
  outline: 'none',
};

const toggleRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const tipsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
};

const tipItemStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'flex-start',
};

const tipIconStyle = {
  color: 'var(--secondary)',
  fontSize: '1.1rem',
};

const tipTextStyle = {
  fontSize: '0.9rem',
  lineHeight: '1.5',
  color: 'rgba(255, 255, 255, 0.7)',
};

export default SchedulePage;
