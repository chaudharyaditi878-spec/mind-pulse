import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from '../components/dashboard/Sidebar';
import TopBar from '../components/dashboard/TopBar';
import AlertBanner from '../components/dashboard/AlertBanner';
import MetricCard from '../components/dashboard/MetricCard';
import StressTrendCard from '../components/dashboard/StressTrendCard';
import ScheduleCard from '../components/dashboard/ScheduleCard';
import MusicInsights from '../components/dashboard/MusicInsights';
import SleepProductivityGraph from '../components/dashboard/SleepProductivityGraph';
import StreakHabitsSystem from '../components/dashboard/StreakHabitsSystem';
import RecommendationEngine from '../components/dashboard/RecommendationEngine';
import FocusMode from '../components/dashboard/FocusMode';
import { getDashboardData, getRecommendations } from '../services/dataService';

const DashboardPage = () => {
  const [data, setData] = useState(null);
  const [recs, setRecs] = useState([]);
  const [isFocusMode, setIsFocusMode] = useState(false);

  useEffect(() => {
    // Simulate data fetching
    const dashboardData = getDashboardData();
    setData(dashboardData);
    setRecs(getRecommendations(dashboardData));
  }, []);

  if (!data) return null;

  return (
    <div style={layoutStyle}>
      <AnimatePresence>
        {isFocusMode && (
          <FocusMode onExit={() => setIsFocusMode(false)} />
        )}
      </AnimatePresence>

      <Sidebar />
      
      <main style={mainStyle}>
        <TopBar onFocusClick={() => setIsFocusMode(true)} />
        
        <div style={scrollContainerStyle}>
          {/* Production Logic: Only show alert if stress is elevated for 3+ days */}
          {data.stress.trend_days_elevated >= 3 && <AlertBanner />}
          
          <div style={metricGridStyle}>
            <MetricCard 
              icon="😴" 
              value={`${data.metrics.sleep.avg_hours}h`} 
              label="Avg Sleep" 
              subtext={`${data.metrics.sleep.difference > 0 ? '↑' : '↓'} ${Math.abs(data.metrics.sleep.difference)}h from target`} 
              color="#3B82F6" 
            />
            <MetricCard 
              icon="😊" 
              value={`${data.metrics.mood.today}/10`} 
              label="Mood Today" 
              subtext={`${data.metrics.mood.trend === 'up' ? '↑' : '↓'} Improved from yesterday`} 
              color="#22C55E" 
            />
            <MetricCard 
              icon="📋" 
              value={data.metrics.tasks.pending_count} 
              label="Pending Tasks" 
              subtext={`${data.metrics.tasks.due_soon} due this week`} 
              color="#F59E0B" 
            />
            <MetricCard 
              icon="🔥" 
              value={data.metrics.streak.current} 
              label="Day Streak" 
              subtext="Keep it up!" 
              color="#EF4444" 
            />
          </div>
          
          <div style={mainGridStyle} className="dashboard-main-grid">
            <div style={leftColStyle}>
              <div style={chartRowStyle}>
                <div style={{ flex: 1.2 }}>
                  <StressTrendCard />
                </div>
                <div style={{ flex: 0.8 }}>
                  <SleepProductivityGraph />
                </div>
              </div>
              
              <div style={bottomRowStyle}>
                <div style={{ flex: 1 }}>
                  <StreakHabitsSystem streakData={data.metrics.streak} />
                </div>
                <div style={{ flex: 1 }}>
                  <MusicInsights />
                </div>
              </div>
            </div>
            
            <aside style={rightColStyle}>
              <ScheduleCard />
              <RecommendationEngine recommendations={recs} />
            </aside>
          </div>
        </div>
      </main>
      
      {/* Background Decor */}
      <div style={glow1Style}></div>
      <div style={glow2Style}></div>
    </div>
  );
};

const layoutStyle = {
  display: 'flex',
  minHeight: '100vh',
  background: '#020205',
  color: '#fff',
  position: 'relative',
  overflowX: 'hidden',
};

const mainStyle = {
  flex: 1,
  marginLeft: '280px',
  height: '100vh',
  display: 'flex',
  flexDirection: 'column',
  zIndex: 1,
};

const scrollContainerStyle = {
  flex: 1,
  overflowY: 'auto',
  padding: '1rem 2rem 3rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const metricGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
  gap: '1.5rem',
  marginBottom: '1rem',
};

const mainGridStyle = {
  display: 'grid',
  gridTemplateColumns: '1.5fr 0.5fr',
  gap: '2rem',
};

const leftColStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
};

const chartRowStyle = {
  display: 'flex',
  gap: '2rem',
  flexWrap: 'wrap',
};

const bottomRowStyle = {
  display: 'flex',
  gap: '2rem',
  flexWrap: 'wrap',
};

const rightColStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
};

const glow1Style = {
  position: 'absolute',
  top: '-10%',
  right: '-10%',
  width: '60vw',
  height: '60vw',
  background: 'radial-gradient(circle, rgba(124, 58, 237, 0.04) 0%, transparent 70%)',
  zIndex: 0,
  filter: 'blur(100px)',
};

const glow2Style = {
  position: 'absolute',
  bottom: '-10%',
  left: '20%',
  width: '60vw',
  height: '60vw',
  background: 'radial-gradient(circle, rgba(34, 197, 94, 0.02) 0%, transparent 70%)',
  zIndex: 0,
  filter: 'blur(100px)',
};

// Global Responsive Rules
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  @media (max-width: 1400px) {
    .dashboard-main-grid {
      grid-template-columns: 1fr !important;
    }
    aside {
      flex-direction: row !important;
      align-items: flex-start !important;
    }
  }
  @media (max-width: 1024px) {
    main { margin-left: 80px !important; }
    aside { flex-direction: column !important; }
  }
  @media (max-width: 768px) {
    main { margin-left: 0 !important; }
    .chart-row, .bottom-row { flex-direction: column !important; }
  }
`;
document.head.appendChild(styleTag);

export default DashboardPage;
