import React from 'react';
import Nominee from '../Nominee/Nominee';
import './Category.css';

const Category = ({ category, selectedNominee, onNomineeSelect, hasAnySelections }) => {
  return (
    <section className="category-section">
      <h2 className="category-title">{category.title}</h2>
      <div className="nominees-grid">
        {category.items.map((nominee) => (
          <Nominee
            key={nominee.id}
            nominee={nominee}
            categoryId={category.id}
            isSelected={selectedNominee === nominee.id}
            onSelect={onNomineeSelect}
            hasAnySelections={hasAnySelections}
          />
        ))}
      </div>
    </section>
  );
};

export default Category; 