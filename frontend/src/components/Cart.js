import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container">
      <h2>Cart</h2>
      {cart.length === 0 && <p>Your cart is empty</p>}

      {cart.map((item) => (
        <div key={item._id} className="cart-item">
          {item.imageUrl && (
            <img src={item.imageUrl} alt={item.name} loading="lazy" />
          )}
          <div>
            <div className="title">{item.name}</div>
            <div className="price">₹{item.price}</div>
          </div>
          <button onClick={() => removeFromCart(item._id)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>
    </div>
  );
};

export default Cart;
