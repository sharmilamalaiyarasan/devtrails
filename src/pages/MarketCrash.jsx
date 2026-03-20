import React from 'react';
import './MarketCrash.css';

const MarketCrash = () => {
  return (
    <div className="crash-container">
      <header className="page-header">
        <h1>Market Anomaly</h1>
        <div className="alert-box badge-danger">
          🚨 SYSTEM LOCKDOWN: BRICK PROTOCOL ACTIVE
        </div>
      </header>

      <div className="crash-content glass-card">
         <div className="crash-header">
            <h2 className="text-danger">Fraud Ring Detected</h2>
            <p className="text-dim">Scenario Analysis: Market Manipulation Attempt</p>
         </div>

         <div className="crash-details">
            <div className="scenario-info">
              <h3>Scenario Parameters</h3>
              <ul>
                <li><strong>Event:</strong> "500 workers suddenly active in Zone B"</li>
                <li><strong>Timing:</strong> Outside standard operational windows</li>
                <li><strong>Origin:</strong> High concentration of new credentials</li>
              </ul>
            </div>

            <div className="detection-grid">
               <div className="det-box glass-card">
                  <p className="text-dim sm uppercase">Anomaly Detection</p>
                  <h3>GPS Anomaly</h3>
                  <span className="text-danger">FAILED</span>
               </div>
               <div className="det-box glass-card">
                  <p className="text-dim sm uppercase">Density Profile</p>
                  <h3>Zone Spike</h3>
                  <span className="text-danger">ALERT</span>
               </div>
               <div className="det-box glass-card">
                  <p className="text-dim sm uppercase">Revenue Validation</p>
                  <h3>No Earnings Pattern</h3>
                  <span className="text-danger">VOID</span>
               </div>
            </div>
         </div>

         <div className="crash-result glass-card">
            <div className="result-main">
              <p className="text-dim uppercase">Threat Assessment</p>
              <h2 className="text-danger">Fraud Score: 92%</h2>
            </div>
            <div className="result-action">
              <h1 className="text-danger">PAYOUT BLOCKED</h1>
              <p>Entities flagged for manual legal review</p>
            </div>
         </div>

         <div className="crash-footer">
            <div className="warning-text">
               ⚠️ Logic Violation: Cluster disruption does not correlate with economic inputs.
            </div>
         </div>
      </div>
    </div>
  );
};

export default MarketCrash;
