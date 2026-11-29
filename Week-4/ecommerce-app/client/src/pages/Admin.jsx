
import React, { useEffect, useState } from 'react'
import API from '../services/api'

function Admin() {
    const [orders, setOrders] = useState([])
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [message, setMessage] = useState('')

    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        image: '',
        category: '',
        stock: ''
    })

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [ordersResponse, productsResponse] =
                    await Promise.all([
                        API.get('/orders'),
                        API.get('/products')
                    ])

                setOrders(ordersResponse.data)
                setProducts(productsResponse.data)
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    'Unable to load dashboard data.'
                )
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [])

    const handleProductChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        })
    }

    const handleAddProduct = async (e) => {
        e.preventDefault()
        setMessage('')

        try {
            const response = await API.post('/products', {
                ...product,
                price: Number(product.price),
                stock: Number(product.stock)
            })

            const newProduct = response.data.product || response.data
            setProducts(previous => [...previous, newProduct])

            setProduct({
                name: '',
                description: '',
                price: '',
                image: '',
                category: '',
                stock: ''
            })

            setMessage('Product added successfully!')
        } catch (err) {
            setMessage(err.response?.data?.message || 'Unable to add product.')
        }
    }

    const handleEditPrice = async (item) => {
        const newPrice = window.prompt('Enter the new price:', item.price)

        if (newPrice === null || newPrice.trim() === '') return

        const price = Number(newPrice)

        if (!Number.isFinite(price) || price < 0) {
            alert('Please enter a valid price.')
            return
        }

        try {
            const response = await API.put(`/products/${item._id}`, { price })
            const updated = response.data.product || response.data

            setProducts(previous =>
                previous.map(p => p._id === item._id ? updated : p)
            )
            setMessage('Product price updated successfully!')
        } catch (err) {
            setMessage(err.response?.data?.message || 'Unable to update price.')
        }
    }

    // Update product stock
    const handleEditStock = async (item) => {
        const newStock = window.prompt(
            'Enter the new stock quantity:',
            item.stock
        )

        if (newStock === null || newStock.trim() === '') return

        const stock = Number(newStock)

        if (!Number.isInteger(stock) || stock < 0) {
            alert('Please enter a valid whole number.')
            return
        }

        try {
            const response = await API.put(
                `/products/${item._id}`,
                { stock }
            )

            const updated = response.data.product || response.data

            setProducts(previous =>
                previous.map(p => p._id === item._id ? updated : p)
            )

            setMessage('Stock updated successfully!')
        } catch (err) {
            setMessage(err.response?.data?.message || 'Unable to update stock.')
        }
    }

    const handleDeleteProduct = async (item) => {
        if (!window.confirm(`Delete ${item.name}?`)) return

        try {
            await API.delete(`/products/${item._id}`)
            setProducts(previous =>
                previous.filter(p => p._id !== item._id)
            )
            setMessage('Product deleted successfully!')
        } catch (err) {
            setMessage(err.response?.data?.message || 'Unable to delete product.')
        }
    }

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const response = await API.put(
                `/orders/${orderId}/status`,
                { status: newStatus }
            )

            setOrders(previous =>
                previous.map(order =>
                    order._id === orderId ? response.data.order : order
                )
            )
            setMessage('Order status updated successfully!')
        } catch (err) {
            setMessage(err.response?.data?.message || 'Status update failed.')
        }
    }

    const lowStockProducts = products.filter(item => item.stock <= 5)

    return (
        <div className="admin-page">
            <h1>MIRAYA Admin Dashboard</h1>
            <p>Manage your boutique orders and products.</p>

            {message && <p>{message}</p>}
            {loading && <p>Loading dashboard...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    <h2>Inventory Alerts</h2>

                    {lowStockProducts.length === 0 ? (
                        <p>All products have sufficient stock!</p>
                    ) : (
                        lowStockProducts.map(item => (
                            <p key={item._id}>
                                ⚠️ Low stock: {item.name} — Only {item.stock} left!
                            </p>
                        ))
                    )}

                    <h2>Add New Product</h2>

                    <form className="admin-product-form" onSubmit={handleAddProduct}>
                        <input name="name" placeholder="Product name" value={product.name} onChange={handleProductChange} required />
                        <textarea name="description" placeholder="Product description" value={product.description} onChange={handleProductChange} required />
                        <input name="price" type="number" min="0" placeholder="Price" value={product.price} onChange={handleProductChange} required />
                        <input name="image" placeholder="Product image URL" value={product.image} onChange={handleProductChange} required />
                        <input name="category" placeholder="Category" value={product.category} onChange={handleProductChange} required />
                        <input name="stock" type="number" min="0" placeholder="Stock quantity" value={product.stock} onChange={handleProductChange} required />
                        <button type="submit">Add Product</button>
                    </form>

                    <h2>Products ({products.length})</h2>

                    {products.map(item => (
                        <div className="admin-order-card" key={item._id}>
                            <h3>{item.name}</h3>
                            <p>Price: ₹{item.price}</p>
                            <p>Category: {item.category}</p>
                            <p>Stock: {item.stock}</p>

                            {item.stock <= 5 && (
                                <p className="low-stock-warning">
                                    ⚠️ Low stock!
                                </p>
                            )}

                            <button className="edit-product-btn" onClick={() => handleEditPrice(item)}>
                                Edit Price
                            </button>

                            <button className="edit-product-btn" onClick={() => handleEditStock(item)}>
                                Update Stock
                            </button>

                            <button className="delete-product-btn" onClick={() => handleDeleteProduct(item)}>
                                Delete Product
                            </button>
                        </div>
                    ))}

                    <h2>Customer Orders</h2>

                    {orders.length === 0 && <p>No orders yet.</p>}

                    {orders.map(order => (
                        <div className="admin-order-card" key={order._id}>
                            <h3>Order #{order._id.slice(-6)}</h3>
                            <p>Customer: {order.customer?.name}</p>
                            <p>Email: {order.customer?.email}</p>
                            <p>Total: ₹{order.totalAmount.toLocaleString('en-IN')}</p>
                            <p>Items: {order.items.length}</p>

                            <label>Update Order Status:</label>
                            <select
                                value={order.status}
                                onChange={e => handleStatusChange(order._id, e.target.value)}
                            >
                                <option value="Pending">Pending</option>
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Delivered">Delivered</option>
                                <option value="Cancelled">Cancelled</option>
                            </select>
                        </div>
                    ))}
                </>
            )}
        </div>
    )
}

export default Admin
