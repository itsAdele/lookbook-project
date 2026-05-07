
import React from 'react';

const HistorySection = ({ history, onDelete, onSelectItem }) => (
  <section className="history-section">
    <h2 className="history-title">Il tuo guardaroba AI</h2>
    <div className="history-grid">
      {history.map((item) => (
        <div 
          key={item._id} 
          className="history-card" 
          onClick={() => onSelectItem(item)} 
          style={{ cursor: 'pointer' }}
        >
          <button 
            className="btn-delete-top" 
            onClick={(e) => {
              e.stopPropagation(); // Evita che il click attivi onSelectItem
              onDelete(item._id);
            }}
          >
            ×
          </button>
          <img src={item.image_url} alt={item.brand} />
          <div className="history-info">
            <span className="h-brand">{item.brand}</span>
            <span className="h-price">{item.suggested_price}€</span>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default HistorySection;