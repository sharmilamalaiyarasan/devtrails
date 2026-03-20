import React from 'react';
import './WorkerDashboard.css';

const WorkerDashboard = () => {
  return (
    <div className="dashboard-container">
      <header className="page-header">
        <div className="header-info">
          <h1>Worker Intelligence Feed</h1>
          <div className="status-badges">
            <span className="badge badge-success">● Online</span>
            <span className="text-dim">Zone: <strong>A</strong></span>
            <span className="text-dim">Time: <strong>7:15 PM</strong></span>
          </div>
        </div>
        <div className="protection-status glass-card">
          <p className="text-dim">PROTECTION STATUS</p>
          <h3 className="text-accent">Active Coverage</h3>
        </div>
      </header>

      <div className="dashboard-grid">
        {/* Earnings Section */}
        <section className="glass-card earnings-card">
          <h3>Earnings Trajectory</h3>
          <div className="earnings-stats">
            <div className="stat-group">
              <p className="text-dim">Current Session</p>
              <div className="stat-value">
                <span className="currency">₹</span>120 <span className="badge badge-success">LIVE</span>
              </div>
            </div>
            <div className="stat-group">
              <p className="text-dim">Expected Baseline</p>
              <div className="stat-value text-dim">
                <span className="currency">₹</span>300
              </div>
            </div>
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: '40%' }}></div>
          </div>
          <p className="progress-label text-dim">40% of daily target achieved</p>
        </section>

        {/* AI Scores Section */}
        <div className="scores-column">
          <section className="glass-card score-card danger">
            <div className="score-info">
              <p className="text-dim uppercase">Anomalous Detection</p>
              <h3>Disruption Score</h3>
            </div>
            <div className="score-value">
              <span className="text-danger">78%</span>
              <p className="score-tag text-danger">CRITICAL ALERT</p>
            </div>
          </section>

          <section className="glass-card score-card success">
            <div className="score-info">
              <p className="text-dim uppercase">Behavioral Integrity</p>
              <h3>Fraud Score</h3>
            </div>
            <div className="score-value">
              <span className="text-success">12%</span>
              <p className="score-tag text-success">VERIFIED CLEAN</p>
            </div>
          </section>
        </div>

        {/* Compensation Engine */}
        <section className="glass-card compensation-card">
          <div className="section-header">
            <h3>Disruption Compensation Engine</h3>
            <span className="badge badge-success">✅ Payout Triggered</span>
          </div>
          
          <div className="comp-stats">
            <div className="comp-stat">
              <p className="text-dim">Quantified Loss</p>
              <h2 className="text-danger">₹180</h2>
            </div>
            <div className="comp-stat">
              <p className="text-dim">Approved Payout</p>
              <h2 className="text-accent">₹126</h2>
            </div>
            <div className="comp-stat">
              <p className="text-dim">Coverage Ratio</p>
              <h2>70% <small className="text-dim">Adjusted</small></h2>
            </div>
          </div>

          <div className="explanation-box">
            <div className="explanation-icon">ℹ️</div>
            <div className="explanation-content">
              <p className="text-dim uppercase sm">System Explanation</p>
              <p>"Multiple workers in your zone are affected. System confirmed disruption and approved compensation."</p>
            </div>
          </div>
        </section>
      </div>

      <button className="btn btn-primary deploy-btn">
        <span>⚡</span> DEPLOY SHIELD
      </button>
    </div>
  );
};

export default WorkerDashboard;
