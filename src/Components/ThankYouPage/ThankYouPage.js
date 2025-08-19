import React from 'react';
import './ThankYouPage.css';

const ThankYouPage = () => {
  return (
    <div className="thank-you-container">
      <div className="thank-you-content">
        <div className="thank-you-icon">
          <div className="checkmark-circle">
            <div className="checkmark"></div>
          </div>
        </div>
        
        <h1 className="thank-you-title">Thank You!</h1>
        
        <div className="thank-you-message">
          <p className="main-message">
            Your ballot has been successfully submitted.
          </p>
          <p className="sub-message">
            Please await your results at a later date.
          </p>
        </div>
        
        <div className="thank-you-details">
          <div className="detail-item">
            <span className="detail-icon">📊</span>
            <span className="detail-text">Your votes have been recorded</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">⏰</span>
            <span className="detail-text">Results will be announced soon</span>
          </div>
          <div className="detail-item">
            <span className="detail-icon">🎬</span>
            <span className="detail-text">Thank you for participating</span>
          </div>
        </div>
        
        <div className="thank-you-footer">
          <p className="footer-text">
            Movie Awards 2021
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;