import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CheckInPage from './pages/CheckInPage';
import StressAnalysisPage from './pages/StressAnalysisPage';
import SchedulePage from './pages/SchedulePage';
import RecommendationsPage from './pages/RecommendationsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/check-in" element={<CheckInPage />} />
        <Route path="/stress-analysis" element={<StressAnalysisPage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/ai-recommendations" element={<RecommendationsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
