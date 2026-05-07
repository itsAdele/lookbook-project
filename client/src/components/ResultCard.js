import React from 'react';

const ResultCard = ({ result, file, onReset }) => (
  <div className="result-container animate-in">
    <div className="result-card">
      <div className="result-header">
        <img src={file} alt="Capo" className="result-preview" />
        <div className="price-badge">{result.suggested_price}€</div>
      </div>
      
      <div className="result-body">
        <p className="range">Range: <strong>{result.price_range.min}€ - {result.price_range.max}€</strong></p>
        <div className="analysis-section">
          <h4>🧐 Analisi dell'esperto</h4>
          <p>{result.motivation}</p>
        </div>
        <div className="tips-section">
          <h4>🚀 Consigli per vendere</h4>
          <ul>{result.selling_tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
        </div>
      </div>
      <button className="btn-secondary" onClick={onReset}>Valuta un altro capo</button>
    </div>
  </div>
);

export default ResultCard;