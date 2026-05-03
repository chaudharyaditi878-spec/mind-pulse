import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import DashboardPreview from '../components/DashboardPreview';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <div style={{ position: 'relative' }}>
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
      <Footer />
      
      {/* Background Blobs for Atmosphere */}
      <div style={blob1Style}></div>
      <div style={blob2Style}></div>
    </div>
  );
};

const blob1Style = {
  position: 'fixed',
  top: '-10%',
  right: '-5%',
  width: '50vw',
  height: '50vw',
  background: 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)',
  zIndex: -1,
  filter: 'blur(100px)',
};

const blob2Style = {
  position: 'fixed',
  bottom: '-10%',
  left: '-5%',
  width: '40vw',
  height: '40vw',
  background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)',
  zIndex: -1,
  filter: 'blur(100px)',
};

export default LandingPage;
