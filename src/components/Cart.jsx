import React from 'react';
import './Cart.css';

const Cart = () => {
  const cartItems = [
    { id: 1, name: 'Premium Headphones', price: 89.99, qty: 1, image: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 2, name: 'Smart Watch', price: 199.99, qty: 2, image: 'https://images.unsplash.com/photo-1504041639445-1f3715289f9f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
    { id: 3, name: 'Designer Sneakers', price: 129.99, qty: 1, image: 'https://images.unsplash.com/photo-1552341478-6cc6e2c66cde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' },
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <main className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <p className="cart-subtitle">Review your order before checkout</p>

        <section className="cart-list">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div className="item-details">
                <h2>{item.name}</h2>
                <p>${item.price.toFixed(2)}</p>
                <p>Quantity: {item.qty}</p>
              </div>
            </article>
          ))}
        </section>

        <div className="cart-footer">
          <div className="total-block">
            <span>Total</span>
            <strong>${total.toFixed(2)}</strong>
          </div>
          <button className="checkout-btn">Checkout</button>
        </div>
      </div>
    </main>
  );
};

export default Cart;
