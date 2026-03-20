import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="login-container">
      <div className="grid-overlay"></div>
      
      <div className="login-card glass-card">
        <div className="login-header">
          <div className="login-logo">🛡️</div>
          <h1>AI INCOME</h1>
          <h2 className="text-accent">PROTECTION SYSTEM</h2>
          <p className="subtitle">AI-powered income protection for gig workers</p>
        </div>

        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <span className="input-icon">📧</span>
              <input 
                type="email" 
                placeholder="email@nexus.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Security Protocol</label>
            <div className="input-wrapper">
              <span className="input-icon">🔒</span>
              <input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="login-actions">
            <button type="submit" className="btn btn-primary">
              LOGIN AS WORKER <span>→</span>
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/command-center')}>
              LOGIN AS ADMIN <span>🔓</span>
            </button>
          </div>
        </form>

        <div className="login-footer">
          <a href="#" className="text-dim">Forgot access keys?</a>
          <a href="#" className="text-accent">Register Entity</a>
        </div>
      </div>
      
      <div className="system-status">
        <span className="status-dot"></span> SYSTEM: OPERATIONAL
      </div>
    </div>
  );
};

export default LoginPage;
