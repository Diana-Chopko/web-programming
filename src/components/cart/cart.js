import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart, decreaseQuantity, removeFromCart } from '../../redux/actions';
import './cart.css';

/**
 * Renders the shopping cart page using Redux store with item variations.
 * @returns {JSX.Element} The cart component.
 */
const Cart = () => {
  const cartItems = useSelector((state) => state.cartItems);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce((sum, item) => {
    const numericPrice = Number(String(item.price).replace(/,/g, ''));
    return sum + numericPrice * item.quantity;
  }, 0);

  const content = (
    <section className="cart-page">
      <h2>Shopping Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/catalog" className="back-btn">Go to Catalog</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.cartItemId} className="cart-item">
                <img src={item.image} alt={`${item.brand} ${item.model}`} className="cart-item-img" />
                <div className="cart-item-info">
                  <h3>{item.brand} {item.model}</h3>
                  <p style={{ margin: '4px 0', color: '#555', fontSize: '14px' }}>
                    Color: <strong>{item.selectedColor}</strong> | Tires: <strong>{item.selectedTires}</strong>
                  </p>
                  <p className="cart-item-price">${item.price}</p>
                </div>
                <div className="cart-item-controls">
                  <button onClick={() => dispatch(decreaseQuantity(item.cartItemId))} className="qty-btn">-</button>
                  <span className="qty-value">{item.quantity}</span>
                  <button onClick={() => dispatch(addToCart(item, 1))} className="qty-btn">+</button>
                  <button onClick={() => dispatch(removeFromCart(item.cartItemId))} className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Total amount: ${totalPrice.toLocaleString()}</h3>
            <div className="cart-actions">
              <Link to="/catalog" className="back-btn">Back to Catalog</Link>
              <button className="continue-btn">Continue</button>
            </div>
          </div>
        </>
      )}
    </section>
  );

  return content;
};

export default Cart;