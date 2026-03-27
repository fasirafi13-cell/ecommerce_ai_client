import React from 'react';
import './Shop.css';

const Shop = () => {
  const products = [
    { id: 1, name: '4K LED TV', price: 999.99, image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Wireless Earbuds', price: 129.99, image: 'https://images.unsplash.com/photo-1611988614220-846c3d2f7892?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Modern Sunglasses', price: 59.99, image: 'https://images.unsplash.com/photo-1506617420156-8e4536971650?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 4, name: 'Sneaker Collection', price: 139.99, image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 5, name: 'Leather Backpack', price: 179.99, image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 6, name: 'Smartphone', price: 799.99, image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  const addToCart = (product) => {
    alert(`${product.name} added to cart`);
  };

  return (
    <main className="shop-page">
      <div className="shop-wrapper">
        <h1>Shop Products</h1>
        <p>Handpicked items for your every need.</p>

        <div className="products-grid">
          {products.map((product) => (
            <article key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-overlay">
                  <button onClick={() => addToCart(product)}>Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <h2>{product.name}</h2>
                <p>${product.price.toFixed(2)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};

export default Shop;
