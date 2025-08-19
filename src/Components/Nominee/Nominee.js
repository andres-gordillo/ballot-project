import React from 'react';
import './Nominee.css';

const Nominee = ({ nominee, isSelected, onSelect, categoryId, hasAnySelections }) => {
  const handleClick = () => {
    onSelect(categoryId, nominee.id);
  };

  const getCardClassName = () => {
    let className = 'nominee-card';
    
    if (isSelected) {
      className += ' selected';
    } else if (hasAnySelections) {
      // Only dim non-selected cards if there are any selections
      className += ' dimmed';
    }
    
    return className;
  };

  return (
    <div 
      className={getCardClassName()}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
      aria-pressed={isSelected}
    >
      <div className="nominee-image-container">
        <img 
          src={nominee.photoUrL} 
          alt={nominee.title}
          className="nominee-image"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/200x300/009B86/FFFFFF?text=Movie';
          }}
        />
      </div>
      <div className="nominee-info">
        <h3 className="nominee-title">{nominee.title}</h3>
      </div>
    </div>
  );
};

export default Nominee; 