import React from 'react';
import { motion } from 'framer-motion';
import dashboardImg from '../assets/dashboard-preview.png';

const DashboardPreview = () => {
  return (
    <section style={sectionStyle}>
      <div className="container">
        <div style={contentWrapperStyle} className="preview-grid">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={textSideStyle}
          >
            <span style={labelStyle}>ANALYTICS ENGINE</span>
            <h2 style={titleStyle}>Visualizing Your <span style={highlightStyle}>Pulse.</span></h2>
            <p style={descStyle}>The MindPulse dashboard provides a real-time visualization of your cognitive load, stress indices, and recovery windows in one calm interface.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={imageSideStyle}
          >
            <div style={browserFrameStyle}>
              <div style={browserHeaderStyle}>
                <div style={dotStyle}></div>
                <div style={dotStyle}></div>
                <div style={dotStyle}></div>
              </div>
              <div style={imageWrapperStyle}>
                <img src={dashboardImg} alt="MindPulse Dashboard" style={imageStyle} />
                <div style={glowOverlayStyle}></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const sectionStyle = {
  padding: '100px 0',
  position: 'relative',
  background: 'linear-gradient(to bottom, #020205, #05050a)',
};

const contentWrapperStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '4rem',
  alignItems: 'center',
};

const textSideStyle = {
  zIndex: 2,
};

const labelStyle = {
  fontSize: '0.75rem',
  fontWeight: '800',
  letterSpacing: '0.2em',
  color: 'var(--primary)',
  marginBottom: '1.5rem',
  display: 'block',
};

const titleStyle = {
  fontSize: 'clamp(2rem, 5vw, 3rem)',
  fontWeight: '600',
  lineHeight: '1.2',
  marginBottom: '1.5rem',
  letterSpacing: '-0.02em',
};

const highlightStyle = {
  color: 'var(--secondary)',
};

const descStyle = {
  fontSize: '1rem',
  color: 'var(--text-muted)',
  marginBottom: '2rem',
  lineHeight: '1.7',
};

const imageSideStyle = {
  position: 'relative',
  width: '100%',
};

const browserFrameStyle = {
  background: '#0F172A',
  borderRadius: '20px',
  padding: '8px',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  boxShadow: '0 30px 60px -10px rgba(0,0,0,0.5)',
  overflow: 'hidden',
};

const browserHeaderStyle = {
  display: 'flex',
  gap: '6px',
  marginBottom: '8px',
  paddingLeft: '8px',
};

const dotStyle = {
  width: '6px',
  height: '6px',
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.1)',
};

const imageWrapperStyle = {
  borderRadius: '12px',
  overflow: 'hidden',
  position: 'relative',
};

const imageStyle = {
  width: '100%',
  height: 'auto',
  display: 'block',
};

const glowOverlayStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.05), transparent)',
  pointerEvents: 'none',
};

export default DashboardPreview;
