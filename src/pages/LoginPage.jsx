import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const [role, setRole] = useState('student');
  const [mode, setMode] = useState('login');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (newRole === 'teacher') {
      setMode('login'); // Teachers can only login
    }
  };

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    interests: '',
    course: '',
  });

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAuth = (e) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    setTimeout(() => {
      setIsLoading(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div style={pageWrapperStyle}>
      {/* Futuristic Background Grid */}
      <div style={gridBackgroundStyle}></div>
      
      <Link to="/" style={backHomeStyle}>← Back to Home</Link>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={mainCardStyle}
      >
        <div style={headerStyle}>
          <h1 style={logoStyle}>MINDPULSE</h1>
          <p style={subtitleStyle}>Select your role to continue</p>
        </div>
        
        {/* Role Selection */}
        <div style={roleContainerStyle}>
          <motion.div 
            onClick={() => handleRoleChange('student')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              ...roleCardStyle,
              ...(role === 'student' ? activeRoleStyle : inactiveRoleStyle)
            }}
          >
            <span style={roleIconStyle}>🎓</span>
            <div style={roleTextWrapper}>
              <p style={roleTitleStyle}>Student</p>
              <p style={roleSubStyle}>Access wellness tools</p>
            </div>
          </motion.div>
          
          <motion.div 
            onClick={() => handleRoleChange('teacher')}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              ...roleCardStyle,
              ...(role === 'teacher' ? activeRoleStyle : inactiveRoleStyle)
            }}
          >
            <span style={roleIconStyle}>🏫</span>
            <div style={roleTextWrapper}>
              <p style={roleTitleStyle}>Teacher</p>
              <p style={roleSubStyle}>Monitor insights</p>
            </div>
          </motion.div>
        </div>
        
        {/* Toggle Switch - Only show for Students */}
        <AnimatePresence>
          {role === 'student' && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              style={toggleContainerStyle}
            >
              <div 
                style={toggleBgStyle}
                onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
              >
                <motion.div 
                  animate={{ x: mode === 'login' ? 0 : '100%' }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  style={toggleActiveStyle}
                />
                <div style={{...toggleItemStyle, opacity: mode === 'login' ? 1 : 0.5}}>LOGIN</div>
                <div style={{...toggleItemStyle, opacity: mode === 'register' ? 1 : 0.5}}>REGISTER</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {role === 'teacher' && (
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={infoMessageStyle}
          >
            Teacher accounts are managed by administration.
          </motion.p>
        )}
        
        {/* Auth Form */}
        <form style={formStyle} onSubmit={handleAuth}>
          <AnimatePresence mode="wait">
            {mode === 'register' ? (
              <motion.div
                key="register-fields"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                style={fieldsWrapperStyle}
              >
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>FULL NAME</label>
                  <input 
                    name="fullName"
                    type="text" 
                    placeholder="Your full name" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>EMAIL ADDRESS</label>
                  <input 
                    name="email"
                    type="email" 
                    placeholder="name@email.com" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>INTERESTS</label>
                  <input 
                    name="interests"
                    type="text" 
                    placeholder="e.g. music, reading, sports" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.interests}
                    onChange={handleInputChange}
                  />
                </div>
                
                {role === 'student' && (
                  <div style={inputGroupStyle}>
                    <label style={labelStyle}>COURSE / YEAR</label>
                    <input 
                      name="course"
                      type="text" 
                      placeholder="e.g. B.S. Psych • Year 3" 
                      style={inputStyle} 
                      className="futuristic-input"
                      value={formData.course}
                      onChange={handleInputChange}
                    />
                  </div>
                )}
                
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>CREATE PASSWORD</label>
                  <input 
                    name="password"
                    type="password" 
                    placeholder="••••••••" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="login-fields"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                style={fieldsWrapperStyle}
              >
                <div style={inputGroupStyle}>
                  <label style={labelStyle}>EMAIL ADDRESS</label>
                  <input 
                    name="email"
                    type="email" 
                    placeholder="Enter your email" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                
                <div style={inputGroupStyle}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <label style={labelStyle}>PASSWORD</label>
                    <span style={forgotStyle}>Forgot Password?</span>
                  </div>
                  <input 
                    name="password"
                    type="password" 
                    placeholder="••••••••" 
                    style={inputStyle} 
                    className="futuristic-input"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.button 
            whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(124, 58, 237, 0.4)' }}
            whileTap={{ scale: 0.98 }}
            style={primaryBtnStyle}
            disabled={isLoading}
          >
            {isLoading ? "Synchronizing..." : `${mode === 'login' ? 'Login' : 'Create Account'} →`}
          </motion.button>
        </form>
      </motion.div>
      
      {/* Decorative Glows */}
      <div style={blueGlowStyle}></div>
      <div style={purpleGlowStyle}></div>
    </div>
  );
};

const pageWrapperStyle = {
  minHeight: '100vh',
  background: '#020205',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
  position: 'relative',
  overflow: 'hidden',
};

const gridBackgroundStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundImage: `linear-gradient(rgba(124, 58, 237, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(124, 58, 237, 0.03) 1px, transparent 1px)`,
  backgroundSize: '40px 40px',
  zIndex: 0,
};

const mainCardStyle = {
  width: '100%',
  maxWidth: '520px',
  background: 'rgba(15, 23, 42, 0.6)',
  backdropFilter: 'blur(20px)',
  borderRadius: '32px',
  padding: '3.5rem 3rem',
  border: '1px solid rgba(124, 58, 237, 0.2)',
  boxShadow: '0 0 40px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(124, 58, 237, 0.05)',
  zIndex: 10,
  position: 'relative',
};

const headerStyle = {
  textAlign: 'center',
  marginBottom: '2.5rem',
};

const logoStyle = {
  fontSize: '2.2rem',
  fontWeight: '900',
  letterSpacing: '0.1em',
  color: '#fff',
  textShadow: '0 0 15px rgba(6, 182, 212, 0.4)',
  marginBottom: '0.5rem',
  fontFamily: 'var(--font-heading)',
};

const subtitleStyle = {
  fontSize: '0.9rem',
  color: 'rgba(255, 255, 255, 0.5)',
  letterSpacing: '0.05em',
};

const roleContainerStyle = {
  display: 'flex',
  gap: '1rem',
  marginBottom: '2.5rem',
};

const roleCardStyle = {
  flex: 1,
  padding: '1.25rem',
  borderRadius: '20px',
  cursor: 'pointer',
  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  border: '1px solid transparent',
};

const activeRoleStyle = {
  background: 'rgba(6, 182, 212, 0.1)',
  border: '1px solid rgba(6, 182, 212, 0.5)',
  boxShadow: '0 0 20px rgba(6, 182, 212, 0.15)',
};

const inactiveRoleStyle = {
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.05)',
  opacity: 0.6,
};

const roleIconStyle = {
  fontSize: '1.5rem',
};

const roleTextWrapper = {
  display: 'flex',
  flexDirection: 'column',
};

const roleTitleStyle = {
  fontSize: '1rem',
  fontWeight: '700',
  color: '#fff',
};

const roleSubStyle = {
  fontSize: '0.75rem',
  color: 'rgba(255, 255, 255, 0.4)',
};

const toggleContainerStyle = {
  display: 'flex',
  justifyContent: 'center',
  marginBottom: '2.5rem',
};

const toggleBgStyle = {
  width: '100%',
  height: '50px',
  background: 'rgba(255, 255, 255, 0.03)',
  borderRadius: '100px',
  padding: '4px',
  display: 'flex',
  position: 'relative',
  cursor: 'pointer',
  border: '1px solid rgba(255, 255, 255, 0.05)',
};

const toggleActiveStyle = {
  position: 'absolute',
  width: 'calc(50% - 4px)',
  height: '40px',
  background: 'rgba(124, 58, 237, 0.2)',
  border: '1px solid rgba(124, 58, 237, 0.4)',
  borderRadius: '100px',
  boxShadow: '0 0 15px rgba(124, 58, 237, 0.2)',
};

const toggleItemStyle = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.8rem',
  fontWeight: '800',
  letterSpacing: '0.1em',
  color: '#fff',
  zIndex: 1,
  transition: 'opacity 0.3s ease',
};

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
};

const fieldsWrapperStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.25rem',
};

const inputGroupStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.5rem',
};

const labelStyle = {
  fontSize: '0.7rem',
  fontWeight: '800',
  color: 'rgba(255, 255, 255, 0.3)',
  letterSpacing: '0.1em',
};

const inputStyle = {
  width: '100%',
  padding: '14px 20px',
  borderRadius: '16px',
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(255, 255, 255, 0.08)',
  color: '#fff',
  fontSize: '1rem',
  outline: 'none',
  transition: 'all 0.3s ease',
};

const forgotStyle = {
  fontSize: '0.75rem',
  color: 'rgba(124, 58, 237, 0.8)',
  cursor: 'pointer',
};

const primaryBtnStyle = {
  padding: '18px',
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #06B6D4 0%, #7C3AED 100%)',
  color: '#fff',
  fontSize: '1rem',
  fontWeight: '700',
  border: 'none',
  cursor: 'pointer',
  marginTop: '1rem',
  boxShadow: '0 10px 20px -5px rgba(6, 182, 212, 0.3)',
};

const backHomeStyle = {
  position: 'absolute',
  top: '2rem',
  left: '2rem',
  color: 'rgba(255, 255, 255, 0.3)',
  fontSize: '0.9rem',
  textDecoration: 'none',
  transition: 'opacity 0.3s ease',
  zIndex: 10,
};

const blueGlowStyle = {
  position: 'absolute',
  top: '20%',
  left: '10%',
  width: '40vw',
  height: '40vw',
  background: 'radial-gradient(circle, rgba(6, 182, 212, 0.05) 0%, transparent 70%)',
  zIndex: 0,
  filter: 'blur(100px)',
};

const purpleGlowStyle = {
  position: 'absolute',
  bottom: '10%',
  right: '10%',
  width: '40vw',
  height: '40vw',
  background: 'radial-gradient(circle, rgba(124, 58, 237, 0.05) 0%, transparent 70%)',
  zIndex: 0,
  filter: 'blur(100px)',
};

const infoMessageStyle = {
  textAlign: 'center',
  fontSize: '0.85rem',
  color: 'rgba(255, 255, 255, 0.4)',
  marginBottom: '2rem',
  fontStyle: 'italic',
};

export default LoginPage;
