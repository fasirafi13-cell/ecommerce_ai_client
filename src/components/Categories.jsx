import React from 'react';
import './Categories.css';

const Categories = () => {
  const categories = [
    { id: 1, name: 'Electronics', image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Fashion', image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Shoes', image: 'https://images.unsplash.com/photo-1530845644840-70a41a1a6a3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, name: 'Accessories', image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  return (
    <main className="categories-page">
      <div className="categories-wrap">
        <h1>Shop by Category</h1>
        <p>Discover curated collections from top categories.</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <article key={category.id} className="category-card">
              <img src={category.image} alt={category.name} />
              <div className="overlay">
                <h2>{category.name}</h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Categories;
