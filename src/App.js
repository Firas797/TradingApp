import React, { useState } from "react";
import './App.css'

export default function App() {
  const checklist = [
    { id: 1, text: "4H Trend aligned with my trade direction", weight: 10 },
    { id: 2, text: "1H Trend aligned with 4H", weight: 10 },
    { id: 3, text: "CVD confirms direction 1min & 5min & 15min", weight: 10 },
    { id: 4, text: "Price away from POC / using LVN/HVN properly", weight: 10 },
    { id: 5, text: "Clear liquidity target above/below", weight: 10 },
    { id: 6, text: "Valid BOS/CHOCH in my direction", weight: 10 },
    { id: 7, text: "Correct session behavior (London trend / NY reversal)", weight: 5 },
    { id: 8, text: "No high-impact news nearby", weight: 10 },
    { id: 9, text: "Clean entry (FVG / Mitigation / Retest)", weight: 10 },
    { id: 10, text: "RR at least 1:2", weight: 10 },
  ];

  // Win rate data based on confidence percentage
  const winRateData = [
    { percentage: 0, winRate: 30 },
    { percentage: 20, winRate: 35 },
    { percentage: 40, winRate: 45 },
    { percentage: 50, winRate: 55 },
    { percentage: 60, winRate: 65 },
    { percentage: 70, winRate: 75 },
    { percentage: 80, winRate: 82 },
    { percentage: 90, winRate: 88 },
    { percentage: 100, winRate: 92 },
  ];

  const [checked, setChecked] = useState([]);

  const toggleCheck = (id) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const total = checklist.reduce((acc, item) => acc + item.weight, 0);
  const score = checklist
    .filter((item) => checked.includes(item.id))
    .reduce((acc, item) => acc + item.weight, 0);

  const percentage = Math.round((score / total) * 100);
  
  // Calculate estimated win rate based on percentage
  const getWinRate = () => {
    for (let i = 0; i < winRateData.length - 1; i++) {
      if (percentage >= winRateData[i].percentage && percentage <= winRateData[i + 1].percentage) {
        const lower = winRateData[i];
        const upper = winRateData[i + 1];
        const ratio = (percentage - lower.percentage) / (upper.percentage - lower.percentage);
        return Math.round(lower.winRate + (upper.winRate - lower.winRate) * ratio);
      }
    }
    return winRateData[winRateData.length - 1].winRate;
  };

  const winRate = getWinRate();

  return (
    <div className="trading-checklist-app">
      <div className="app-header">
        <h1>📈 Trading Confidence Analyzer</h1>
        <p className="subtitle">Check your setup quality before entering any trade</p>
      </div>

      <div className="main-container">
        <div className="left-panel">
          <div className="checklist-section">
            <h2><span className="icon">✓</span> Trade Setup Checklist</h2>
            <p className="section-description">Check all conditions that apply to your current trade setup:</p>
            
            <div className="checklist-items">
              {checklist.map((item) => (
                <div 
                  key={item.id} 
                  className={`checklist-item ${checked.includes(item.id) ? 'checked' : ''}`}
                  onClick={() => toggleCheck(item.id)}
                >
                  <div className="checkbox-wrapper">
                    <div className="custom-checkbox">
                      {checked.includes(item.id) && <div className="checkmark">✓</div>}
                    </div>
                    <span className="item-text">{item.text}</span>
                  </div>
                  <div className="weight-badge">+{item.weight}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="confidence-card">
            <div className="score-display">
              <div className="score-circle">
                <svg className="progress-ring" width="200" height="200">
                  <circle
                    className="progress-ring-circle"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="transparent"
                    r="85"
                    cx="100"
                    cy="100"
                    style={{
                      strokeDasharray: `${(percentage / 100) * 534} 534`
                    }}
                  />
                </svg>
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>
                <div className="score-text">
                  <span className="score-value">{percentage}%</span>
                  <span className="score-label">Confidence</span>
                </div>
              </div>
            </div>

            <div className="score-details">
              <div className="detail-item">
                <div className="detail-label">Conditions Met</div>
                <div className="detail-value">{checked.length}/{checklist.length}</div>
              </div>
              <div className="detail-item">
                <div className="detail-label">Weight Score</div>
                <div className="detail-value">{score}/{total}</div>
              </div>
            </div>

            <div className="trade-recommendation">
              {percentage >= 70 ? (
                <>
                  <div className="recommendation-good">
                    <span className="recommendation-icon">✅</span>
                    <span className="recommendation-text">High-Quality Setup</span>
                  </div>
                  <p className="recommendation-description">All major conditions met. This trade has a high probability of success.</p>
                </>
              ) : percentage >= 50 ? (
                <>
                  <div className="recommendation-medium">
                    <span className="recommendation-icon">⚠️</span>
                    <span className="recommendation-text">Medium-Quality Setup</span>
                  </div>
                  <p className="recommendation-description">Proceed with caution. Consider waiting for better alignment.</p>
                </>
              ) : (
                <>
                  <div className="recommendation-bad">
                    <span className="recommendation-icon">❌</span>
                    <span className="recommendation-text">Low-Quality Setup</span>
                  </div>
                  <p className="recommendation-description">Avoid this trade. Too many conditions are not met.</p>
                </>
              )}
            </div>
          </div>

          <div className="winrate-section">
            <h3>📊 Estimated Win Rate: <span className="winrate-value">{winRate}%</span></h3>
            <p>Based on your confidence score</p>
            
            <div className="winrate-chart">
              <div className="chart-bar">
                {winRateData.map((point, index) => (
                  <div 
                    key={index} 
                    className="chart-point"
                    style={{
                      left: `${point.percentage}%`,
                      bottom: `${point.winRate}%`,
                      opacity: winRate >= point.winRate ? 1 : 0.5
                    }}
                  >
                    <div className="point-tooltip">
                      {point.percentage}% → {point.winRate}% win rate
                    </div>
                  </div>
                ))}
              </div>
              <div className="chart-labels">
                <span>0%</span>
                <span>25%</span>
                <span>50%</span>
                <span>75%</span>
                <span>100%</span>
              </div>
            </div>
            
            <div className="confidence-tip">
              <strong>💡 Tip:</strong> Aim for at least 70% confidence for optimal trade setups
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}