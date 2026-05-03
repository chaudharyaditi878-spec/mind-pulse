import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import heroImg from '../assets/hero-orb.png';

const Hero = () => {
  return (
    <section style={heroSectionStyle}>
      <div className="container" style={heroGridStyle}>
        <div style={heroTextStyle}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span style={badgeStyle}>AI-POWERED WELLNESS</span>
            <h1 style={headingStyle}>
              Stay Ahead of <br />
              <span style={gradientTextStyle}>Stress.</span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={subheadingStyle}
          >
            Understand Your Mind. Master Your Work. MindPulse monitors your behavior and habits to predict stress before it happens.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            style={ctaGroupStyle}
          >
            <Link to="/login" className="btn-primary" style={primaryBtnStyle}>Start Your Pulse</Link>
            <Link to="/login" className="btn-secondary" style={secondaryBtnStyle}>View Demo</Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.6 }}
            style={trustStyle}
          >
            <p style={trustTextStyle}>The intelligent choice for 50k+ students</p>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={heroVisualStyle}
        >
          <div className="animate-float" style={orbContainerStyle}>
            <img src={heroImg} alt="MindPulse Core" style={orbStyle} />
            <div style={orbGlowStyle}></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const heroSectionStyle = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  paddingTop: '100px',
  paddingBottom: '60px',
  position: 'relative',
  background: 'radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.05) 0%, transparent 40%)',
};

const heroGridStyle = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  gap: '4rem',
  alignItems: 'center',
  justifyContent: 'center',
};

const heroTextStyle = {
  flex: '1 1 500px',
  zIndex: 10,
};

const badgeStyle = {
  fontSize: '0.75rem',
  fontWeight: '700',
  letterSpacing: '0.1em',
  color: 'var(--primary)',
  background: 'rgba(124, 58, 237, 0.1)',
  padding: '6px 14px',
  borderRadius: '100px',
  marginBottom: '1.5rem',
  display: 'inline-block',
  border: '1px solid rgba(124, 58, 237, 0.2)',
};

const headingStyle = {
  fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
  fontWeight: '600',
  lineHeight: '1.1',
  marginBottom: '1.5rem',
  letterSpacing: '-0.02em',
};

const gradientTextStyle = {
  background: 'linear-gradient(135deg, #7C3AED 0%, #22C55E 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const subheadingStyle = {
  fontSize: 'clamp(1rem, 3vw, 1.35rem)',
  color: 'var(--text-muted)',
  marginBottom: '2.5rem',
  maxWidth: '600px',
  fontWeight: '400',
  lineHeight: '1.6',
};

const ctaGroupStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '3rem',
  flexWrap: 'wrap',
};

const primaryBtnStyle = {
  padding: '16px 32px',
  fontSize: '1rem',
};

const secondaryBtnStyle = {
  padding: '16px 32px',
  fontSize: '1rem',
};

const trustStyle = {
  display: 'flex',
  alignItems: 'center',
};

const trustTextStyle = {
  fontSize: '0.85rem',
  color: 'var(--text-muted)',
  opacity: 0.6,
};

const heroVisualStyle = {
  flex: '1 1 400px',
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const orbContainerStyle = {
  position: 'relative',
  width: '100%',
  maxWidth: '450px',
  zIndex: 1,
};

const orbStyle = {
  width: '100%',
  height: 'auto',
  filter: 'drop-shadow(0 0 50px rgba(124, 58, 237, 0.15))',
};

const orbGlowStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '130%',
  height: '130%',
  background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
  zIndex: -1,
};

export default Hero;
