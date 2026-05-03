import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/dashboard/Sidebar';

const CheckInPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    sleepHours: 7,
    screenTime: 4,
    assignments: 5,
    exams: 'None',
    studyHours: 4,
    mood: 7,
    activity: 'Moderate',
    notes: ''
  });

  const [stressScore, setStressScore] = useState(0);

  // Stress Calculation Logic
  useEffect(() => {
    const calcStress = () => {
      let score = (formData.assignments * 3) + 
                  ((10 - formData.mood) * 5) + 
                  ((formData.screenTime / 12) * 10) + 
                  (formData.sleepHours < 6 ? 15 : 0) + 
                  (formData.exams !== 'None' ? 10 : 0);
      
      return Math.min(100, Math.max(0, Math.round(score)));
    };
    setStressScore(calcStress());
  }, [formData]);

  const getRiskLevel = (score) => {
    if (score <= 30) return { label: 'Low', color: '#22C55E', msg: 'Great! Keep up the healthy habits.' };
    if (score <= 70) return { label: 'Moderate', color: '#F59E0B', msg: "You're slightly stressed. Consider taking breaks." };
    return { label: 'High', color: '#EF4444', msg: 'High stress detected. Reduce workload and rest.' };
  };

  const risk = getRiskLevel(stressScore);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate save
    alert('Daily Check-in Submitted Successfully!');
    navigate('/dashboard');
  };

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainStyle}>
        <div style={containerStyle}>
          <header style={headerStyle}>
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              style={titleStyle}
            >
              Daily Check-in ✍️
            </motion.h1>
            <p style={subtitleStyle}>Takes only 2 minutes • Builds your wellness profile</p>
          </header>

          <form onSubmit={handleSubmit} style={formGridStyle}>
            {/* Left Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={sectionStyle}>
                <h3 style={sectionTitleStyle}>Sleep & Rest</h3>
                <div style={inputGroupStyle}>
                  <div style={labelRowStyle}>
                    <label style={labelStyle}>Sleep Hours</label>
                    <span style={valStyle}>{formData.sleepHours}h</span>
                  </div>
                  <input 
                    type="range" min="0" max="12" step="0.5"
                    value={formData.sleepHours}
                    onChange={(e) => setFormData({...formData, sleepHours: parseFloat(e.target.value)})}
                    style={rangeStyle}
                  />
                </div>
                <div style={inputGroupStyle}>
                  <div style={labelRowStyle}>
                    <label style={labelStyle}>Screen Time</label>
                    <span style={valStyle}>{formData.screenTime}h</span>
                  </div>
                  <input 
                    type="range" min="0" max="12" step="0.5"
                    value={formData.screenTime}
                    onChange={(e) => setFormData({...formData, screenTime: parseFloat(e.target.value)})}
                    style={rangeStyle}
                  />
                </div>
              </section>

              <section className="glass-card" style={sectionStyle}>
                <h3 style={sectionTitleStyle}>Mood & Energy</h3>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>How do you feel? (1-10)</label>
                  <div style={moodGridStyle}>
                    {[1,2,3,4,5,6,7,8,9,10].map(num => (
                      <button 
                        key={num}
                        type="button"
                        onClick={() => setFormData({...formData, mood: num})}
                        style={{
                          ...moodBtnStyle,
                          background: formData.mood === num ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                          borderColor: formData.mood === num ? 'var(--primary)' : 'rgba(255,255,255,0.08)'
                        }}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                  <p style={moodLabelStyle}>
                    {formData.mood} — {formData.mood > 7 ? 'Excellent 🌟' : formData.mood > 4 ? 'Good 😊' : 'Struggling 😔'}
                  </p>
                </div>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>Physical Activity</label>
                  <select 
                    style={selectStyle}
                    value={formData.activity}
                    onChange={(e) => setFormData({...formData, activity: e.target.value})}
                  >
                    <option>None</option>
                    <option>Light</option>
                    <option>Moderate (Walk/Yoga)</option>
                    <option>Intense</option>
                  </select>
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={sectionStyle}>
                <h3 style={sectionTitleStyle}>Academic Load</h3>
                <div style={inputGroupStyle}>
                  <div style={labelRowStyle}>
                    <label style={labelStyle}>Pending Assignments</label>
                    <span style={valStyle}>{formData.assignments}</span>
                  </div>
                  <input 
                    type="range" min="0" max="20"
                    value={formData.assignments}
                    onChange={(e) => setFormData({...formData, assignments: parseInt(e.target.value)})}
                    style={rangeStyle}
                  />
                </div>
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>Upcoming Exams</label>
                  <select 
                    style={selectStyle}
                    value={formData.exams}
                    onChange={(e) => setFormData({...formData, exams: e.target.value})}
                  >
                    <option>None</option>
                    <option>1 exam (3–7 days)</option>
                    <option>Multiple exams soon</option>
                  </select>
                </div>
                <div style={inputGroupStyle}>
                  <div style={labelRowStyle}>
                    <label style={labelStyle}>Study Hours Today</label>
                    <span style={valStyle}>{formData.studyHours}h</span>
                  </div>
                  <input 
                    type="range" min="0" max="12" step="0.5"
                    value={formData.studyHours}
                    onChange={(e) => setFormData({...formData, studyHours: parseFloat(e.target.value)})}
                    style={rangeStyle}
                  />
                </div>
              </section>

              <section className="glass-card" style={sectionStyle}>
                <h3 style={sectionTitleStyle}>Personal Concerns</h3>
                <label style={labelStyle}>Optional • Completely private</label>
                <textarea 
                  placeholder="What's on your mind? Any personal stress, relationship concerns, financial worries..."
                  style={textareaStyle}
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                />
              </section>

              {/* Stress Preview */}
              <section className="glass-card" style={{...sectionStyle, border: `1px solid ${risk.color}30`}}>
                <h3 style={sectionTitleStyle}>Live Stress Preview</h3>
                <div style={previewContainerStyle}>
                  <div style={circularWrapperStyle}>
                    <svg width="100" height="100">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                      <motion.circle 
                        cx="50" cy="50" r="40" fill="none" 
                        stroke={risk.color} strokeWidth="8" strokeDasharray="251"
                        initial={{ strokeDashoffset: 251 }}
                        animate={{ strokeDashoffset: 251 - (251 * stressScore) / 100 }}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div style={scoreWrapperStyle}>
                      <span style={{...scoreStyle, color: risk.color}}>{stressScore}</span>
                    </div>
                  </div>
                  <div style={previewTextStyle}>
                    <h4 style={{ color: risk.color, fontWeight: '700', fontSize: '1.1rem' }}>{risk.label} Stress</h4>
                    <p style={insightStyle}>{risk.msg}</p>
                  </div>
                </div>
              </section>
            </div>

            <div style={submitWrapperStyle}>
              <button type="submit" className="btn-primary" style={submitBtnStyle}>
                Submit Daily Check-in & Generate Plan
              </button>
            </div>
          </form>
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
  maxWidth: '1000px',
  margin: '0 auto',
};

const headerStyle = {
  marginBottom: '3rem',
};

const titleStyle = {
  fontSize: '2.5rem',
  fontWeight: '800',
  marginBottom: '0.5rem',
  fontFamily: 'var(--font-heading)',
};

const subtitleStyle = {
  color: 'var(--text-muted)',
  fontSize: '1rem',
};

const formGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
  gap: '2rem',
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const sectionStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const sectionTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '700',
  color: '#fff',
};

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const labelRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const labelStyle = {
  fontSize: '0.85rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const valStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
  color: 'var(--primary)',
};

const rangeStyle = {
  width: '100%',
  accentColor: 'var(--primary)',
  cursor: 'pointer',
};

const moodGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(5, 1fr)',
  gap: '0.5rem',
};

const moodBtnStyle = {
  padding: '10px',
  borderRadius: '8px',
  border: '1px solid',
  color: '#fff',
  fontSize: '0.9rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};

const moodLabelStyle = {
  fontSize: '0.9rem',
  fontWeight: '600',
  textAlign: 'center',
  color: 'var(--text-muted)',
};

const selectStyle = {
  width: '100%',
  padding: '12px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: '#fff',
  fontSize: '0.9rem',
  outline: 'none',
};

const textareaStyle = {
  width: '100%',
  minHeight: '120px',
  padding: '1rem',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: '#fff',
  fontSize: '0.9rem',
  outline: 'none',
  resize: 'none',
};

const previewContainerStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '2rem',
};

const circularWrapperStyle = {
  position: 'relative',
  width: '100px',
  height: '100px',
};

const scoreWrapperStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const scoreStyle = {
  fontSize: '1.5rem',
  fontWeight: '800',
};

const previewTextStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const insightStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  lineHeight: '1.4',
};

const submitWrapperStyle = {
  gridColumn: '1 / -1',
  marginTop: '1rem',
};

const submitBtnStyle = {
  width: '100%',
  padding: '1.25rem',
  fontSize: '1.1rem',
  fontWeight: '700',
  boxShadow: '0 0 30px rgba(124, 58, 237, 0.3)',
};

export default CheckInPage;
