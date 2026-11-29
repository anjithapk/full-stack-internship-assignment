
const express = require('express')
const cors = require('cors')
require('dotenv').config()

const connectDB = require('./config/db')
const productRoutes = require('./routes/productRoutes')
const orderRoutes = require('./routes/orderRoutes')
const authRoutes = require('./routes/authRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Connect to MongoDB
connectDB()

// Main route
app.get('/', (req, res) => {
    res.send('MIRAYA Backend is running!')
})

// API routes
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/auth', authRoutes)

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
    console.log(`MIRAYA Server running on port ${PORT}`)
})
