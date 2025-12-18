import './Cart.css'
import { CartContext } from '../cart';
import { useContext } from 'react';

function CartPage() {
    const {cart , setCart} = useContext(CartContext);
  const total = cart.map; // Hardcoded total for now

  return (
    <div className="cart-page-container">
      <h2 className="cart-title">Your Shopping Bag</h2>
      
      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.id} className="cart-item-row">
            <div className="cart-img-box">
               <img src={item.image} alt={item.name} />
            </div>
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="item-price">{item.price}</p>
            </div>
            <button className="remove-btn">Remove</button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ${total}</h3>
        <button className="checkout-btn">PROCEED TO CHECKOUT</button>
      </div>
    </div>
  );
}

export default CartPage