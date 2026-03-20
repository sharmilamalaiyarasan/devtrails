import React from 'react';
import './RiskAnalysis.css';

const RiskAnalysis = () => {
  return (
    <div className="risk-container">
      <header className="page-header">
        <h1>Risk Analysis</h1>
        <div className="timestamp-badge glass-card">
          <span className="text-dim">TIMESTAMP:</span> 2024.OCT.24 // 14:32:05 UTC
        </div>
      </header>

      <div className="risk-grid">
        <section className="glass-card metric-card">
          <p className="text-dim uppercase sm">Movement Speed</p>
          <div className="large-stat">
            5 <small>km/h</small>
          </div>
        </section>

        <section className="glass-card metric-card">
          <p className="text-dim uppercase sm">Distance Covered</p>
          <div className="large-stat">
            1.2 <small>km</small>
          </div>
        </section>

        <section className="glass-card insights-card">
          <p className="text-dim uppercase sm">System Insights</p>
          <h3 className="text-accent">'Movement slowdown detected'</h3>
        </section>

        <section className="glass-card activity-card">
          <div className="section-header">
            <h3>Activity Log</h3>
            <span className="badge badge-success">LIVE</span>
          </div>
          <div className="activity-list">
            <div className="activity-item">
              <p>Orders Completed</p>
              <div className="progress-mini"><div style={{width: '33%'}}></div></div>
              <span>2</span>
            </div>
            <div className="activity-item">
              <p>Orders Expected</p>
              <div className="progress-mini dim"></div>
              <span>6</span>
            </div>
          </div>
          <div className="log-entries">
            <div className="log-entry">
              <span className="dot"></span>
              <p>GEO_FENCE_EXIT: ZONE_B <small className="text-dim">14:22:15 UTC</small></p>
            </div>
            <div className="log-entry warning">
              <span className="dot"></span>
              <p>ALERT: VELOCITY_DROP_THRESHOLD <small className="text-dim">14:18:02 UTC</small></p>
            </div>
          </div>
        </section>

        <section className="glass-card breakdown-card">
          <h3>Breakdown</h3>
          <div className="breakdown-stats">
            <div className="b-stat">
              <p className="text-dim">Earnings Drop</p>
              <h2 className="text-danger">60%</h2>
              <div className="b-progress danger"><div style={{width: '60%'}}></div></div>
            </div>
            <div className="b-stat">
              <p className="text-dim">Movement Drop</p>
              <h2 className="text-accent">50%</h2>
              <div className="b-progress accent"><div style={{width: '50%'}}></div></div>
            </div>
            <div className="b-stat">
              <p className="text-dim">Zone Impact</p>
              <h2 className="text-danger">HIGH</h2>
            </div>
          </div>
          <div className="final-verdict glass-card">
            <h2>Disruption Confirmed ✅</h2>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RiskAnalysis;
