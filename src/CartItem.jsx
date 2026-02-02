import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

// Parse cost string (e.g. "$15" or "$12.50") to number
const parseCost = (costStr) => {
  if (typeof costStr !== 'string') return 0;
  const num = parseFloat(costStr.replace(/[^0-9.]/g, ''));
  return isNaN(num) ? 0 : num;
};

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const [orderPlaced, setOrderPlaced] = useState(false);

  // Calculate total amount for all products in the cart
  const calculateTotalAmount = () => {
    const total = cart.reduce((sum, item) => {
      return sum + parseCost(item.cost) * (item.quantity || 1);
    }, 0);
    return total.toFixed(2);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    if (onContinueShopping) onContinueShopping(e);
  };

  const handleCheckoutShopping = (e) => {
    e.preventDefault();
    setOrderPlaced(true);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item));
  };

  // Calculate subtotal for each plant type (cost × quantity)
  const calculateTotalCost = (item) => {
    const subtotal = parseCost(item.cost) * (item.quantity || 1);
    return subtotal.toFixed(2);
  };

  return (
    <div className="cart-container">
      {orderPlaced ? (
        <h2 style={{ color: 'black', marginTop: '20px', textAlign: 'center' }}>Thank you for your order!</h2>
      ) : (
        <>
          <h2 style={{ color: 'black' }}>Total Cart Amount: €{calculateTotalAmount()}</h2>
          <div>
            {cart.length === 0 ? (
              <p style={{ color: 'black', marginTop: '20px' }}>Your cart is empty.</p>
            ) : (
            cart.map(item => (
              <div className="cart-item" key={item.name}>
                <img className="cart-item-image" src={item.image} alt={item.name} />
                <div className="cart-item-details">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-cost">{item.cost.replace('$', '€')}</div>
                  <div className="cart-item-quantity">
                    <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                    <span className="cart-item-quantity-value">{item.quantity}</span>
                    <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
                  </div>
                  <div className="cart-item-total">Total: €{calculateTotalCost(item)}</div>
                  <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
                </div>
              </div>
            ))
            )}
          </div>
        </>
      )}
      <div style={{ marginTop: '20px', color: 'black' }} className='total_cart_amount'></div>
      <div className="continue_shopping_btn">
        <button className="get-started-button" onClick={(e) => handleContinueShopping(e)}>Continue Shopping</button>
        <br />
        <button className="get-started-button1" onClick={(e) => handleCheckoutShopping(e)}>Checkout</button>
      </div>
    </div>
  );
};

export default CartItem;


