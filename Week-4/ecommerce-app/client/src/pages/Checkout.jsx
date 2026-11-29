
import React, { useContext, useState } from 'react'
import { CartContext } from '../context/CartContext'
import API from '../services/api'

function Checkout() {
    const { cart, cartTotal, clearCart } = useContext(CartContext)

    const [customer, setCustomer] = useState({
        name: '',
        email: '',
        address: '',
        phone: ''
    })

    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [placedOrder, setPlacedOrder] = useState(null)

    function handleChange(e) {
        setCustomer({
            ...customer,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault()

        if (cart.length === 0) {
            setMessage('Your cart is empty!')
            return
        }

        try {
            setLoading(true)
            setMessage('')

            const orderData = {
                customer,
                items: cart.map(item => ({
                    productId: item._id || item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                }))
            }

            const response = await API.post('/orders', orderData)

            setPlacedOrder(response.data.order)
            clearCart()

            setMessage('Your order has been placed successfully!')

            setCustomer({
                name: '',
                email: '',
                address: '',
                phone: ''
            })

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                'Unable to place your order. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    if (placedOrder) {
        return (
            <section className="checkout-page">
                <div className="order-confirmation">
                    <h1>Thank You for Shopping with MIRAYA!</h1>

                    <p className="success-message">
                        Your order has been placed successfully.
                    </p>

                    <h2>Order Confirmation</h2>

                    <p>
                        Order ID: {placedOrder._id}
                    </p>

                    <p>
                        Customer: {placedOrder.customer.name}
                    </p>

                    <p>
                        Email: {placedOrder.customer.email}
                    </p>

                    <p>
                        Order Status: {placedOrder.status}
                    </p>

                    <h3>Purchased Items</h3>

                    {placedOrder.items.map((item, index) => (
                        <p key={index}>
                            {item.name} × {item.quantity}
                            {' — '}
                            ₹{item.price * item.quantity}
                        </p>
                    ))}

                    <h2>
                        Total: ₹{placedOrder.totalAmount.toLocaleString('en-IN')}
                    </h2>

                    <p>We appreciate your order. Discover. Love. Wear.</p>

                    <button onClick={() => window.location.href = '/'}>
                        Continue Shopping
                    </button>
                </div>
            </section>
        )
    }

    return (
        <section className="checkout-page">
            <h2>Checkout</h2>

            <div className="checkout-container">
                <form onSubmit={handleSubmit}>
                    <h3>Delivery Details</h3>

                    <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={customer.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={customer.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Phone Number"
                        value={customer.phone}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="address"
                        placeholder="Delivery Address"
                        value={customer.address}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? 'Placing Order...' : 'Place Order'}
                    </button>

                    {message && <p>{message}</p>}
                </form>

                <div className="order-summary">
                    <h3>Order Summary</h3>

                    {cart.map(item => (
                        <p key={item._id || item.id}>
                            {item.name} × {item.quantity}
                            <span>
                                ₹{item.price * item.quantity}
                            </span>
                        </p>
                    ))}

                    <h3>
                        Total: ₹{cartTotal.toLocaleString('en-IN')}
                    </h3>
                </div>
            </div>
        </section>
    )
}

export default Checkout
