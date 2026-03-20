import React from 'react';
import './AIEngine.css';

const AIEngine = () => {
  return (
    <div className="engine-container">
      <header className="page-header">
        <h1>AI Insight Engine</h1>
        <div className="confidence-badge glass-card">
          <span className="text-dim">CONFIDENCE:</span> <span className="text-success">98.4%</span>
        </div>
      </header>

      <div className="engine-grid">
        <section className="glass-card formula-card">
          <div className="formula-header">
            <span className="icon">📊</span>
            <h3>Disruption Score Formula</h3>
          </div>
          <div className="formula-display">
            <code>Disruption = Earnings + Movement + Zone</code>
          </div>
          <div className="formula-breakdown">
            <div className="f-item">
              <span className="dot text-danger">●</span>
              <p><strong>Earnings:</strong> 60% drop observed in target zone</p>
            </div>
            <div className="f-item">
              <span className="dot text-accent">●</span>
              <p><strong>Movement:</strong> 50% decrease in velocity indices</p>
            </div>
            <div className="f-item">
              <span className="dot text-dim">●</span>
              <p><strong>Zone:</strong> High density of reports from Sector A</p>
            </div>
          </div>
        </section>

        <section className="glass-card formula-card">
          <div className="formula-header">
            <span className="icon">🛡️</span>
            <h3>Fraud Score Formula</h3>
          </div>
          <div className="formula-display">
            <code>Fraud = GPS + Behavior + Zone Mismatch</code>
          </div>
          <div className="formula-breakdown">
            <div className="f-item">
              <span className="dot text-success">●</span>
              <p><strong>GPS:</strong> 0% anomaly detected (Clean Path)</p>
            </div>
            <div className="f-item">
              <span className="dot text-success">●</span>
              <p><strong>Behavior:</strong> Consistent with historical data</p>
            </div>
            <div className="f-item">
              <span className="dot text-success">●</span>
              <p><strong>Zone Mismatch:</strong> None (Aligned with request)</p>
            </div>
          </div>
        </section>

        <section className="glass-card decision-card">
          <div className="decision-header">
             <span className="text-dim uppercase">Final Decision Engine</span>
             <h2>Logic Execution</h2>
          </div>
          <div className="logic-flow">
            <div className="logic-node active">
              <span className="node-val text-danger">HIGH</span>
              <p className="text-dim">Disruption</p>
            </div>
            <div className="logic-op">+</div>
            <div className="logic-node active">
              <span className="node-val text-success">LOW</span>
              <p className="text-dim">Fraud</p>
            </div>
            <div className="logic-op">→</div>
            <div className="logic-result glass-card">
              <h2 className="text-success">PAYOUT APPROVED</h2>
              <p className="text-dim">Compensation triggered automatically</p>
            </div>
          </div>
        </section>
      </div>

      <div className="engine-footer text-dim">
        ⚡ Judgement processed in 42ms // KINETIC-7 PROTOCOL
      </div>
    </div>
  );
};

export default AIEngine;
