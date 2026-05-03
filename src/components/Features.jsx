import React from 'react';
import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: "🧠",
      title: "Cognitive Pulse",
      desc: "Our AI measures your mental rhythm in real-time to optimize your deep work windows.",
      accent: "#7C3AED"
    },
    {
      icon: "⚡",
      title: "Predictive Analytics",
      desc: "Identify stress triggers before they lead to burnout with behavior-pattern recognition.",
      accent: "#22C55E"
    },
    {
      icon: "🌿",
      title: "Mental Recovery",
      desc: "Calm, science-backed recovery protocols designed to lower cortisol levels instantly.",
      accent: "#22C55E"
    },
    {
      icon: "🎧",
      title: "Neural Audio",
      desc: "Adaptive soundscapes that pulse with your brainwaves for total distraction-free focus.",
      accent: "#0F172A"
    }
  ];

  return (
    <section id="features" style={sectionStyle}>
      <div className="container">
        <div style={headerStyle}>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            style={sectionBadgeStyle}
          >
            THE PULSE SYSTEM
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={sectionTitleStyle}
          >
            Intelligent Wellness for <span style={textGradientStyle}>Peak Productivity</span>
          </motion.h2>
        </div>
        
        <div style={gridStyle}>
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10 }}
              className="glass-card"
              style={cardStyle}
            >
              <div style={{ ...iconBoxStyle, background: `${f.accent}15`, borderColor: `${f.accent}30` }}>
                <span style={iconTextStyle}>{f.icon}</span>
              </div>
              <h3 style={cardTitleStyle}>{f.title}</h3>
              <p style={cardDescStyle}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const sectionStyle = {
  padding: '100px 0',
  background: 'radial-gradient(circle at center, rgba(124, 58, 237, 0.02) 0%, transparent 70%)',
};

const headerStyle = {
  textAlign: 'center',
  marginBottom: '4rem',
};

const sectionBadgeStyle = {
  fontSize: '0.75rem',
  fontWeight: '800',
  letterSpacing: '0.2em',
  color: 'var(--primary)',
  marginBottom: '1rem',
  display: 'block',
};

const sectionTitleStyle = {
  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
  fontWeight: '600',
  maxWidth: '800px',
  margin: '0 auto',
  lineHeight: '1.2',
  letterSpacing: '-0.02em',
};

const textGradientStyle = {
  background: 'linear-gradient(135deg, #7C3AED, #22C55E)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
  gap: '1.5rem',
};

const cardStyle = {
  padding: '2.5rem',
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
};

const iconBoxStyle = {
  width: '60px',
  height: '60px',
  borderRadius: '16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '2rem',
  border: '1px solid',
  fontSize: '1.5rem',
};

const iconTextStyle = {
  filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.1))',
};

const cardTitleStyle = {
  fontSize: '1.25rem',
  fontWeight: '600',
  marginBottom: '1rem',
  color: '#fff',
};

const cardDescStyle = {
  color: 'var(--text-muted)',
  fontSize: '1rem',
  lineHeight: '1.6',
};

export default Features;
