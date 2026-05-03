import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import { getStressAnalysisData } from '../services/dataService';

const StressAnalysisPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    setData(getStressAnalysisData());
  }, []);

  if (!data) return null;

  const getLevelInfo = (score) => {
    if (score <= 30) return { label: 'Low Stress', color: '#22C55E', icon: '😊' };
    if (score <= 70) return { label: 'Moderate Stress', color: '#F59E0B', icon: '😐' };
    return { label: 'High Stress', color: '#EF4444', icon: '😰' };
  };

  const level = getLevelInfo(data.currentScore);

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainStyle}>
        <div style={containerStyle}>
          <header style={headerStyle}>
            <h1 style={titleStyle}>Stress Analysis 🧠</h1>
            <p style={subtitleStyle}>Deep insights into your wellness patterns</p>
          </header>

          <div style={gridStyle}>
            {/* Left Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={cardStyle}>
                <h3 style={cardTitleStyle}>Current Stress Score</h3>
                <div style={gaugeContainerStyle}>
                  <div style={gaugeWrapperStyle}>
                    <svg width="200" height="120" viewBox="0 0 200 120">
                      <path d="M20,100 A80,80 0 0,1 180,100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round" />
                      <motion.path 
                        d="M20,100 A80,80 0 0,1 180,100" 
                        fill="none" stroke={level.color} strokeWidth="12" strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: data.currentScore / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div style={scoreLabelStyle}>
                      <span style={{...scoreValueStyle, color: level.color}}>{data.currentScore}</span>
                      <span style={scoreTotalStyle}>/100</span>
                    </div>
                  </div>
                  <div style={{...badgeStyle, background: `${level.color}15`, color: level.color}}>
                    {level.icon} {level.label}
                  </div>
                </div>
              </section>

              <section className="glass-card" style={cardStyle}>
                <h3 style={cardTitleStyle}>Stress Contributors</h3>
                <div style={contributorsListStyle}>
                  {data.contributors.map((c, i) => (
                    <div key={i} style={contributorItemStyle}>
                      <div style={contributorHeaderStyle}>
                        <span style={contributorLabelStyle}>{c.label}</span>
                        <span style={contributorValStyle}>{c.value}%</span>
                      </div>
                      <div style={progressBgStyle}>
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${c.value}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          style={{...progressFillStyle, background: c.color}} 
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={cardStyle}>
                <h3 style={cardTitleStyle}>28-Day Stress History</h3>
                <div style={historyGridStyle}>
                  {data.history.map((score, i) => (
                    <motion.div 
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: i * 0.02 }}
                      style={{
                        ...historyBlockStyle,
                        background: score <= 30 ? '#22C55E' : score <= 70 ? '#F59E0B' : '#EF4444',
                        opacity: 0.3 + (score / 100) * 0.7
                      }}
                      title={`Day ${i+1}: ${score}`}
                    />
                  ))}
                </div>
                <div style={legendStyle}>
                  <span style={legendTextStyle}>Less Stressed</span>
                  <div style={legendGradientStyle}>
                    <div style={{...legendBlockStyle, background: '#22C55E'}}></div>
                    <div style={{...legendBlockStyle, background: '#F59E0B'}}></div>
                    <div style={{...legendBlockStyle, background: '#EF4444'}}></div>
                  </div>
                  <span style={legendTextStyle}>More Stressed</span>
                </div>
              </section>

              <section className="glass-card" style={{...cardStyle, background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)'}}>
                <h3 style={cardTitleStyle}>AI Insight 🤖</h3>
                <div style={aiContentStyle}>
                  <p style={aiMessageStyle}>
                    Excellent patterns! Your sleep consistency is above average. Your stress scores have been declining over the last 5 days — a clear indicator that your habits are working.
                  </p>
                  <div style={dividerStyle}></div>
                  <div style={statusRowStyle}>
                    <span style={statusIconStyle}>✔</span>
                    <span style={statusTextStyle}>No major stress triggers detected</span>
                  </div>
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
  maxWidth: '1000px',
  margin: '0 auto',
};

const headerStyle = {
  marginBottom: '3rem',
};

const titleStyle = {
  fontSize: '2.25rem',
  fontWeight: '800',
  marginBottom: '0.5rem',
  fontFamily: 'var(--font-heading)',
};

const subtitleStyle = {
  color: 'var(--text-muted)',
  fontSize: '1rem',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
  gap: '2rem',
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const cardStyle = {
  padding: '2rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const cardTitleStyle = {
  fontSize: '1.1rem',
  fontWeight: '700',
  color: '#fff',
};

const gaugeContainerStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
  padding: '1rem 0',
};

const gaugeWrapperStyle = {
  position: 'relative',
  width: '200px',
  height: '110px',
};

const scoreLabelStyle = {
  position: 'absolute',
  bottom: '10px',
  left: 0,
  right: 0,
  textAlign: 'center',
};

const scoreValueStyle = {
  fontSize: '2.5rem',
  fontWeight: '800',
};

const scoreTotalStyle = {
  fontSize: '1rem',
  opacity: 0.3,
  marginLeft: '4px',
};

const badgeStyle = {
  padding: '8px 16px',
  borderRadius: '100px',
  fontSize: '0.85rem',
  fontWeight: '700',
};

const contributorsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const contributorItemStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
};

const contributorHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
};

const contributorLabelStyle = {
  fontSize: '0.9rem',
  fontWeight: '600',
  color: 'var(--text-muted)',
};

const contributorValStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
};

const progressBgStyle = {
  height: '8px',
  background: 'rgba(255,255,255,0.03)',
  borderRadius: '100px',
  overflow: 'hidden',
};

const progressFillStyle = {
  height: '100%',
  borderRadius: '100px',
};

const historyGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(7, 1fr)',
  gap: '8px',
};

const historyBlockStyle = {
  aspectRatio: '1',
  borderRadius: '4px',
  cursor: 'pointer',
};

const legendStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
  marginTop: '1rem',
};

const legendTextStyle = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  opacity: 0.5,
};

const legendGradientStyle = {
  display: 'flex',
  gap: '4px',
};

const legendBlockStyle = {
  width: '12px',
  height: '12px',
  borderRadius: '2px',
};

const aiContentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const aiMessageStyle = {
  fontSize: '1rem',
  lineHeight: '1.6',
  color: 'rgba(255,255,255,0.8)',
};

const dividerStyle = {
  height: '1px',
  background: 'rgba(255,255,255,0.08)',
};

const statusRowStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
};

const statusIconStyle = {
  color: '#22C55E',
  fontSize: '1rem',
};

const statusTextStyle = {
  fontSize: '0.9rem',
  color: 'var(--text-muted)',
};

export default StressAnalysisPage;
