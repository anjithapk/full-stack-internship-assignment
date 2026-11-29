import React, { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import { Link } from 'react-router-dom'

function Cart() {
    const { cart, removeFromCart, updateQuantity, cartTotal } =
        useContext(CartContext)

    return (
        <section className="cart-page">
            <h2>Your Shopping Cart</h2>

            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <img src={item.image} alt={item.name} />

                            <div>
                                <h3>{item.name}</h3>
                                <p>₹{item.price}</p>

                                <div className="quantity-controls">
                                    <button onClick={() => updateQuantity(item.id, -1)}>
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button onClick={() => updateQuantity(item.id, 1)}>
                                        +
                                    </button>
                                </div>

                                <p>
                                    Subtotal: ₹{item.price * item.quantity}
                                </p>
                            </div>

                            <button
                                className="remove-btn"
                                onClick={() => removeFromCart(item.id)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <h3 className="cart-total">
                        Total: ₹{cartTotal.toFixed(2)}
                    </h3>

                    <Link to="/checkout" className="checkout-btn">
                        Proceed to Checkout →
                    </Link>
                </>
            )}
        </section>
    )
}

export default Cart