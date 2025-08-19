import React from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, selections, ballotData }) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      onClose();
    }
  };

  return (
    <div 
      className="modal-overlay" 
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-content">
        <button 
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>
        
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">Thank You!</h2>
          <p className="modal-subtitle">Your selections have been submitted successfully.</p>
        </div>
        
        <div className="modal-body">
          <h3 className="selections-title">Your Selections:</h3>
          <div className="selections-list">
            {Object.entries(selections).map(([categoryId, nomineeId]) => {
              const category = ballotData?.items?.find(cat => cat.id === categoryId);
              const nominee = category?.items?.find(nom => nom.id === nomineeId);
              
              return (
                <div key={categoryId} className="selection-item">
                  <span className="category-name">{category?.title}:</span>
                  <span className="nominee-name">{nominee?.title}</span>
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="modal-footer">
          <button 
            className="modal-close-button"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};



export default Modal; 