import React from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  
  const sections = [
    {
      title: 'OVERVIEW',
      items: [
        { name: 'Dashboard', path: '/dashboard', icon: '📊' },
        { name: 'Daily Check-in', path: '/check-in', icon: '📅' },
        { name: 'Stress Analysis', path: '/stress-analysis', icon: '🧠' },
      ]
    },
    {
      title: 'TOOLS',
      items: [
        { name: 'Smart Schedule', path: '/schedule', icon: '🗓️' },
        { name: 'AI Recommendations', path: '/ai-recommendations', icon: '🤖' },
        { name: 'Focus Mode', path: '#focus', icon: '⚡' },
      ]
    },
    {
      title: 'WELLBEING',
      items: [
        { name: 'Rewards', path: '#rewards', icon: '🏆' },
        { name: 'Mental Health', path: '#health', icon: '🌿' },
        { name: 'Insights', path: '#insights', icon: '📈' },
      ]
    }
  ];

  return (
    <aside style={sidebarStyle} className="sidebar-responsive">
      <div style={logoWrapperStyle}>
        <Link to="/" style={logoStyle}>
          Mind<span style={logoPulseStyle}>Pulse</span>
        </Link>
      </div>
      
      <div style={navWrapperStyle}>
        {sections.map((section, idx) => (
          <div key={idx} style={sectionStyle}>
            <p style={sectionTitleStyle}>{section.title}</p>
            <nav style={navStyle}>
              {section.items.map((item) => (
                <Link 
                  key={item.name} 
                  to={item.path} 
                  style={{
                    ...navItemStyle,
                    ...(location.pathname === item.path ? activeNavItemStyle : {})
                  }}
                >
                  <span style={iconStyle}>{item.icon}</span>
                  <span style={textStyle}>{item.name}</span>
                  {location.pathname === item.path && <motion.div layoutId="sidebarActiveGlow" style={activeGlowStyle} />}
                </Link>
              ))}
            </nav>
          </div>
        ))}
      </div>
      
      <div style={userProfileCardStyle}>
        <div style={avatarWrapperStyle}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User" style={avatarImgStyle} />
        </div>
        <div style={userInfoStyle} className="sidebar-user-info">
          <p style={userNameStyle}>Sarah Chen</p>
          <p style={userCourseStyle}>B.S. Psychology • Year 3</p>
        </div>
      </div>
    </aside>
  );
};

const sidebarStyle = {
  width: '280px',
  height: '100vh',
  position: 'fixed',
  top: 0,
  left: 0,
  background: 'rgba(2, 2, 5, 0.95)',
  backdropFilter: 'blur(30px)',
  borderRight: '1px solid rgba(255, 255, 255, 0.05)',
  display: 'flex',
  flexDirection: 'column',
  padding: '2.5rem 1.25rem',
  zIndex: 100,
};

const logoWrapperStyle = {
  marginBottom: '3rem',
  paddingLeft: '0.75rem',
};

const logoStyle = {
  fontSize: '1.4rem',
  fontWeight: '800',
  color: '#fff',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.04em',
};

const logoPulseStyle = {
  background: 'linear-gradient(135deg, #7C3AED, #22C55E)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const navWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '2.5rem',
  overflowY: 'auto',
  paddingRight: '5px',
};

const sectionStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
};

const sectionTitleStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: 'rgba(255, 255, 255, 0.3)',
  letterSpacing: '0.15em',
  paddingLeft: '1rem',
};

const navStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
};

const navItemStyle = {
  display: 'flex',
  alignItems: 'center',
  padding: '10px 14px',
  borderRadius: '12px',
  color: 'var(--text-muted)',
  fontSize: '0.9rem',
  fontWeight: '600',
  transition: 'all 0.3s ease',
  position: 'relative',
  gap: '0.75rem',
};

const activeNavItemStyle = {
  color: '#fff',
  background: 'rgba(255, 255, 255, 0.04)',
};

const iconStyle = {
  fontSize: '1.1rem',
};

const textStyle = {
  zIndex: 2,
};

const activeGlowStyle = {
  position: 'absolute',
  left: '-14px',
  width: '4px',
  height: '20px',
  background: 'var(--primary)',
  borderRadius: '0 4px 4px 0',
  boxShadow: '0 0 15px var(--primary)',
};

const userProfileCardStyle = {
  marginTop: 'auto',
  padding: '1.25rem',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
};

const avatarWrapperStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '10px',
  overflow: 'hidden',
  flexShrink: 0,
};

const avatarImgStyle = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const userInfoStyle = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
};

const userNameStyle = {
  fontSize: '0.9rem',
  fontWeight: '700',
  color: '#fff',
};

const userCourseStyle = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

export default Sidebar;
