import React, { useState, useEffect } from 'react';
import Category from '../Category/Category';
import Modal from '../Modal/Modal';
import ThankYouPage from '../ThankYouPage/ThankYouPage';
import { getBallotData } from '../../Api/Api';
import './Ballot.css';

const Ballot = () => {
  const [ballotData, setBallotData] = useState(null);
  const [selections, setSelections] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showThankYou, setShowThankYou] = useState(false);

  useEffect(() => {
    const selectedCategories = localStorage.getItem('selections');
    if (selectedCategories) {
      setSelections(JSON.parse(selectedCategories));
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('selections', JSON.stringify(selections));
  }, [selections])

  useEffect(() => {
    const fetchBallotData = async () => {
      try {
        setLoading(true);
        const data = await getBallotData();
        setBallotData(data);
      } catch (err) {
        setError('Failed to load ballot data. Please make sure the backend server is running.');
        console.error('Error fetching ballot data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBallotData();
  }, []);

  const handleNomineeSelect = (categoryId, nomineeId) => {
    setSelections(prev => ({
      ...prev,
      [categoryId]: nomineeId
    }));
  };

  const handleSubmit = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelections({});
    setShowThankYou(true);
  };

  const clearSelections = () => {
    setSelections({});
  };

  const getSelectedNominee = (categoryId) => {
    return selections[categoryId] || null;
  };

  const hasSelections = Object.keys(selections).length > 0;
  const hasAnySelections = Object.keys(selections).length > 0;
  const totalCategories = ballotData?.items?.length || 0;
  const selectedCount = Object.keys(selections).length;
  const progressPercentage = totalCategories > 0 ? (selectedCount / totalCategories) * 100 : 0;

  if (showThankYou) {
    return <ThankYouPage />;
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading ballot data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2 className="error-title">Error</h2>
        <p className="error-message">{error}</p>
        <p className="error-hint">Please run 'npm run backend' to start the server.</p>
      </div>
    );
  }

  return (
    <div className="ballot-container">
      {/* Progress Indicator */}
      <div className="progress-indicator">
        <div className="progress-header">
          <h3 className="progress-title">Selection Progress</h3>
          <span className="progress-count">
            {selectedCount} of {totalCategories} categories selected
          </span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <span className="progress-percentage">{Math.round(progressPercentage)}%</span>
        </div>
      </div>

      <div className="ballot-content">
        {hasAnySelections && (
          <button className="clear-selections-button" onClick={clearSelections}>
            Clear All Selections
          </button>
        )}
        
        {ballotData?.items?.map((category) => (
          <Category
            key={category.id}
            category={category}
            selectedNominee={getSelectedNominee(category.id)}
            onNomineeSelect={handleNomineeSelect}
            hasAnySelections={hasAnySelections}
          />
        ))}
      </div>
      
      <div className="submit-section">
        <button
          className={`submit-button ${!hasSelections ? 'disabled' : ''}`}
          onClick={handleSubmit}
          disabled={!hasSelections}
        >
          Submit Ballot
        </button>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selections={selections}
        ballotData={ballotData}
      />
    </div>
  );
};

export default Ballot;