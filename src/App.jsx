import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import WorkerDashboard from './pages/WorkerDashboard';
import RiskAnalysis from './pages/RiskAnalysis';
import AIEngine from './pages/AIEngine';
import CommandCenter from './pages/CommandCenter';
import MarketCrash from './pages/MarketCrash';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<WorkerDashboard />} />
          <Route path="/monitoring" element={<RiskAnalysis />} />
          <Route path="/ai-analysis" element={<AIEngine />} />
          <Route path="/command-center" element={<CommandCenter />} />
          <Route path="/market-crash" element={<MarketCrash />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
