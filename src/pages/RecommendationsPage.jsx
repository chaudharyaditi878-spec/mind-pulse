import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import { getDashboardData, getTieredRecommendations, getWeeklyChallenge } from '../services/dataService';

const RecommendationsPage = () => {
  const [data, setData] = useState(null);
  const [tieredRecs, setTieredRecs] = useState(null);
  const [challenge, setChallenge] = useState(null);

  useEffect(() => {
    const dashboardData = getDashboardData();
    setData(dashboardData);
    setTieredRecs(getTieredRecommendations(dashboardData.stress.current_score, dashboardData.metrics));
    setChallenge(getWeeklyChallenge());
  }, []);

  if (!data || !tieredRecs) return null;

  const stressLevelLabel = data.stress.current_score < 30 ? 'Low stress detected — amplify your productivity!' :
                           data.stress.current_score <= 70 ? 'Moderate stress — maintain your balance.' :
                           'High stress — prioritize your recovery.';

  return (
    <div style={layoutStyle}>
      <Sidebar />
      <main style={mainStyle}>
        <div style={containerStyle}>
          <header style={headerStyle}>
            <h1 style={titleStyle}>AI Recommendations 💡</h1>
            <p style={subtitleStyle}>Personalized actions to reduce burnout risk</p>
          </header>

          <div style={gridStyle}>
            {/* Left Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={cardStyle}>
                <h3 style={cardTitleStyle}>Priority Actions</h3>
                <p style={stressLabelStyle}>{stressLevelLabel}</p>
                <div style={actionsListStyle}>
                  {tieredRecs.priority.map((rec, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      style={{...actionItemStyle, borderLeft: `4px solid ${rec.color}`}}
                    >
                      <div style={actionHeaderStyle}>
                        <span style={actionTitleStyle}>{rec.title}</span>
                        <span style={{...tagStyle, color: rec.color, borderColor: `${rec.color}40`}}>{rec.tag}</span>
                      </div>
                      <p style={actionDescStyle}>{rec.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section className="glass-card" style={cardStyle}>
                <h3 style={cardTitleStyle}>Mindfulness & Recovery</h3>
                <div style={simpleListStyle}>
                  {tieredRecs.mindfulness.map((rec, i) => (
                    <div key={i} style={simpleItemStyle}>
                      <span style={bulletStyle}>✦</span>
                      <div>
                        <p style={simpleTitleStyle}>{rec.title}</p>
                        <p style={simpleDescStyle}>{rec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Right Column */}
            <div style={columnStyle}>
              <section className="glass-card" style={{...cardStyle, background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(34, 197, 94, 0.05) 100%)'}}>
                <h3 style={cardTitleStyle}>Academic Strategy</h3>
                <div style={simpleListStyle}>
                  {tieredRecs.academic.map((rec, i) => (
                    <div key={i} style={simpleItemStyle}>
                      <span style={{...bulletStyle, color: '#22C55E'}}>✔</span>
                      <div>
                        <p style={simpleTitleStyle}>{rec.title}</p>
                        <p style={simpleDescStyle}>{rec.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="glass-card" style={challengeCardStyle}>
                <div style={challengeHeaderStyle}>
                  <h3 style={cardTitleStyle}>Weekly Challenge 🏆</h3>
                  <div style={pointsBadgeStyle}>+{challenge.points} PTS</div>
                </div>
                <div style={challengeContentStyle}>
                  <p style={challengeTitleStyle}>{challenge.title}</p>
                  <div style={progressContainerStyle}>
                    <div style={progressHeaderStyle}>
                      <span style={progressLabelStyle}>Progress</span>
                      <span style={progressValStyle}>{challenge.progress} / {challenge.total} days</span>
                    </div>
                    <div style={progressBgStyle}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                        style={progressFillStyle}
                      />
                    </div>
                  </div>
                  <p style={challengeFooterStyle}>Complete 2 more days to unlock bonus points!</p>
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
  maxWidth: '1100px',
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
  gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))',
  gap: '2.5rem',
};

const columnStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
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
};

const stressLabelStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
  color: 'var(--secondary)',
  letterSpacing: '0.02em',
};

const actionsListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const actionItemStyle = {
  padding: '1.25rem',
  background: 'rgba(255, 255, 255, 0.02)',
  borderRadius: '0 12px 12px 0',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const actionHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const actionTitleStyle = {
  fontSize: '1rem',
  fontWeight: '700',
};

const tagStyle = {
  fontSize: '0.65rem',
  fontWeight: '800',
  letterSpacing: '0.05em',
  padding: '4px 8px',
  borderRadius: '4px',
  border: '1px solid',
  background: 'rgba(255, 255, 255, 0.03)',
};

const actionDescStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  lineHeight: '1.5',
};

const simpleListStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const simpleItemStyle = {
  display: 'flex',
  gap: '1rem',
  alignItems: 'flex-start',
};

const bulletStyle = {
  color: 'var(--primary)',
  fontSize: '1rem',
};

const simpleTitleStyle = {
  fontSize: '0.95rem',
  fontWeight: '700',
  marginBottom: '4px',
};

const simpleDescStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  lineHeight: '1.4',
};

const challengeCardStyle = {
  padding: '2rem',
  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const challengeHeaderStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const pointsBadgeStyle = {
  fontSize: '0.75rem',
  fontWeight: '800',
  background: 'var(--secondary)',
  color: '#000',
  padding: '4px 10px',
  borderRadius: '100px',
  boxShadow: '0 0 15px var(--secondary)',
};

const challengeContentStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const challengeTitleStyle = {
  fontSize: '1.4rem',
  fontWeight: '800',
  fontFamily: 'var(--font-heading)',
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
  color: 'rgba(255, 255, 255, 0.6)',
};

const progressValStyle = {
  fontSize: '0.8rem',
  fontWeight: '700',
};

const progressBgStyle = {
  height: '8px',
  background: 'rgba(255, 255, 255, 0.05)',
  borderRadius: '100px',
  overflow: 'hidden',
};

const progressFillStyle = {
  height: '100%',
  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
  borderRadius: '100px',
};

const challengeFooterStyle = {
  fontSize: '0.8rem',
  color: 'rgba(255, 255, 255, 0.4)',
  fontStyle: 'italic',
};

export default RecommendationsPage;
