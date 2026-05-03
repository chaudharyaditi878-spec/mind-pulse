import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FocusMode = ({ onExit }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [soundscape, setSoundscape] = useState('Deep Focus');
  
  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={overlayStyle}
    >
      {/* Immersive Background */}
      <div style={neuralBackgroundStyle}>
        <motion.div 
          animate={{ 
            scale: isActive ? [1, 1.1, 1] : 1,
            opacity: isActive ? [0.3, 0.5, 0.3] : 0.3 
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={neuralOrbStyle} 
        />
      </div>

      <div style={contentStyle}>
        <div style={headerStyle}>
          <button onClick={onExit} style={exitBtnStyle}>← Exit Focus</button>
          <div style={statusBadgeStyle}>
            <span style={dotStyle}></span>
            NEURAL SYNC ACTIVE
          </div>
        </div>

        <div style={timerContainerStyle}>
          <motion.h1 
            key={timeLeft}
            initial={{ scale: 0.9, opacity: 0.5 }}
            animate={{ scale: 1, opacity: 1 }}
            style={timerStyle}
          >
            {formatTime(timeLeft)}
          </motion.h1>
          <p style={phaseStyle}>{isActive ? 'DEEP WORK IN PROGRESS' : 'READY TO FOCUS'}</p>
        </div>

        <div style={controlsStyle}>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTimer} 
            style={mainBtnStyle}
          >
            {isActive ? 'Pause' : 'Start Session'}
          </motion.button>
          <button onClick={resetTimer} style={secondaryBtnStyle}>Reset</button>
        </div>

        <div style={audioCardStyle}>
          <p style={audioLabelStyle}>SOUNDSCAPE</p>
          <div style={audioSelectorStyle}>
            {['Deep Focus', 'Neural Rain', 'Binaural Beta'].map(s => (
              <button 
                key={s}
                onClick={() => setSoundscape(s)}
                style={{
                  ...audioBtnStyle,
                  ...(soundscape === s ? activeAudioBtnStyle : {})
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={footerStyle}>
        <p style={tipStyle}>AI Suggestion: "Your neural patterns are optimal for logic-based tasks right now."</p>
      </div>
    </motion.div>
  );
};

const overlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: '#020205',
  zIndex: 2000,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  color: '#fff',
  overflow: 'hidden',
};

const neuralBackgroundStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 0,
};

const neuralOrbStyle = {
  width: '600px',
  height: '600px',
  background: 'radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, transparent 70%)',
  borderRadius: '50%',
  filter: 'blur(60px)',
};

const contentStyle = {
  zIndex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '4rem',
  width: '100%',
  maxWidth: '600px',
  padding: '0 2rem',
};

const headerStyle = {
  position: 'absolute',
  top: '3rem',
  left: '3rem',
  right: '3rem',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
};

const exitBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: 'rgba(255, 255, 255, 0.4)',
  fontSize: '0.9rem',
  cursor: 'pointer',
  fontWeight: '600',
  transition: 'color 0.3s ease',
};

const statusBadgeStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '8px 16px',
  borderRadius: '100px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  fontSize: '0.7rem',
  fontWeight: '800',
  letterSpacing: '0.1em',
  color: 'var(--secondary)',
};

const dotStyle = {
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: 'var(--secondary)',
  boxShadow: '0 0 10px var(--secondary)',
};

const timerContainerStyle = {
  textAlign: 'center',
};

const timerStyle = {
  fontSize: 'clamp(5rem, 15vw, 10rem)',
  fontWeight: '800',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.04em',
  lineHeight: '1',
  marginBottom: '1rem',
};

const phaseStyle = {
  fontSize: '0.9rem',
  fontWeight: '800',
  color: 'rgba(255, 255, 255, 0.3)',
  letterSpacing: '0.2em',
};

const controlsStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
  width: '100%',
};

const mainBtnStyle = {
  width: '100%',
  maxWidth: '280px',
  padding: '20px',
  borderRadius: '20px',
  background: '#fff',
  color: '#000',
  border: 'none',
  fontSize: '1.1rem',
  fontWeight: '700',
  cursor: 'pointer',
  boxShadow: '0 20px 40px -10px rgba(255, 255, 255, 0.2)',
};

const secondaryBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: 'rgba(255, 255, 255, 0.4)',
  fontSize: '0.9rem',
  cursor: 'pointer',
};

const audioCardStyle = {
  width: '100%',
  padding: '2rem',
  borderRadius: '24px',
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  textAlign: 'center',
};

const audioLabelStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: 'rgba(255, 255, 255, 0.3)',
  letterSpacing: '0.1em',
  marginBottom: '1.5rem',
};

const audioSelectorStyle = {
  display: 'flex',
  gap: '0.75rem',
  justifyContent: 'center',
  flexWrap: 'wrap',
};

const audioBtnStyle = {
  padding: '10px 18px',
  borderRadius: '12px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  color: 'rgba(255, 255, 255, 0.6)',
  fontSize: '0.85rem',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};

const activeAudioBtnStyle = {
  background: 'rgba(255, 255, 255, 0.1)',
  borderColor: 'rgba(255, 255, 255, 0.2)',
  color: '#fff',
};

const footerStyle = {
  position: 'absolute',
  bottom: '4rem',
  textAlign: 'center',
  padding: '0 2rem',
};

const tipStyle = {
  fontSize: '0.9rem',
  color: 'rgba(255, 255, 255, 0.4)',
  maxWidth: '400px',
  lineHeight: '1.5',
};

export default FocusMode;
