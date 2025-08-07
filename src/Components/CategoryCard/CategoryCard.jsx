import React from 'react';
import '../Styles/reset.css';
import '../Styles/utils.css';
import '../Styles/layout.css';

function CategoryCard({ category }) {
    return (
        <div className="category-card">
            <img src={category.image} alt={category.name} />
            <div className="category-card-content">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
            </div>
        </div>
    );
}

export default CategoryCard;
