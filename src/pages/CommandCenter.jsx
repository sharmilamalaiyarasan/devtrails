import React from 'react';
import './CommandCenter.css';

const CommandCenter = () => {
  return (
    <div className="admin-container">
      <header className="page-header">
        <h1>Command Center</h1>
        <div className="admin-status glass-card">
          <span className="dot badge-success"></span> ADMIN ACCESS: GRANTED
        </div>
      </header>

      <div className="admin-grid">
        <section className="glass-card stats-card">
          <div className="stat-row">
            <div className="stat-box">
              <p className="text-dim uppercase sm">Total Workers</p>
              <h2>120</h2>
              <span className="text-success small">+4.2%</span>
            </div>
            <div className="stat-box">
              <p className="text-dim uppercase sm">Affected</p>
              <h2 className="text-danger">45</h2>
              <span className="text-dim small">37%</span>
            </div>
            <div className="stat-box">
              <p className="text-dim uppercase sm">Fraud Alerts</p>
              <h2 className="text-accent">3</h2>
              <span className="text-dim small">Pending</span>
            </div>
          </div>
        </section>

        <section className="glass-card zone-card">
          <div className="section-header">
            <h3>Zone Monitoring Grid</h3>
            <div className="legend">
              <span className="small text-danger">● Critical</span>
              <span className="small text-success">● Stable</span>
            </div>
          </div>
          <div className="zone-grid-display">
            <div className="zone-item critical">
              <div className="zone-header">
                <h4>Zone A</h4>
                <span className="badge badge-danger">High Disruption</span>
              </div>
              <div className="zone-meta">
                <p>42 Workers</p>
                <p>Shield: <span className="text-danger">OFF</span></p>
              </div>
              <div className="mini-chart"><div style={{width: '88%', background: 'var(--danger)'}}></div></div>
            </div>
            <div className="zone-item stable">
               <div className="zone-header">
                <h4>Zone B</h4>
                <span className="badge badge-success">Normal</span>
              </div>
              <div className="zone-meta">
                <p>78 Workers</p>
                <p>Shield: <span className="text-success">ON</span></p>
              </div>
              <div className="mini-chart"><div style={{width: '24%', background: 'var(--success)'}}></div></div>
            </div>
          </div>
        </section>

        <section className="glass-card alerts-card">
          <h3>Fraud Alerts Queue</h3>
          <table className="alerts-table">
            <thead>
              <tr className="text-dim uppercase sm">
                <th>Worker</th>
                <th>Anomaly Type</th>
                <th>Confidence</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>W102</strong> A. Richards</td>
                <td className="text-accent">📍 GPS anomaly detected</td>
                <td>92%</td>
                <td><span className="badge badge-danger">Review</span></td>
                <td><button className="btn-table">Investigate</button></td>
              </tr>
              <tr>
                <td><strong>W210</strong> M. Kowalski</td>
                <td className="text-dim">🔄 Unusual behavior pattern</td>
                <td>76%</td>
                <td><span className="badge-outline">Flagged</span></td>
                <td><button className="btn-table">Investigate</button></td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default CommandCenter;
