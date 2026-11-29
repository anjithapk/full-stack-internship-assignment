
const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')

const Order = require('../models/Order')
const Product = require('../models/Product')
const { protect, adminOnly } = require('../middleware/authMiddleware')

// Place an order and automatically reduce stock
router.post('/', async (req, res) => {
    const session = await mongoose.startSession()

    try {
        const { customer, items } = req.body

        if (!customer || !items || items.length === 0) {
            return res.status(400).json({
                message: 'Customer details and order items are required'
            })
        }

        let savedOrder

        await session.withTransaction(async () => {
            let totalAmount = 0

            for (const item of items) {
                if (
                    !mongoose.isValidObjectId(item.productId) ||
                    !Number.isInteger(item.quantity) ||
                    item.quantity <= 0
                ) {
                    throw new Error('Invalid product or quantity')
                }

                const updatedProduct = await Product.findOneAndUpdate(
                    {
                        _id: item.productId,
                        stock: { $gte: item.quantity }
                    },
                    {
                        $inc: { stock: -item.quantity }
                    },
                    {
                        new: true,
                        session
                    }
                )

                if (!updatedProduct) {
                    throw new Error(
                        `Insufficient stock for ${item.name}`
                    )
                }

                totalAmount += updatedProduct.price * item.quantity
            }

            const order = new Order({
                customer,
                items,
                totalAmount
            })

            const createdOrders = await Order.create(
                [order],
                { session }
            )

            savedOrder = createdOrders[0]
        })

        res.status(201).json({
            message: 'Order placed successfully!',
            order: savedOrder
        })

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    } finally {
        await session.endSession()
    }
})

// Get all orders — admin only
router.get('/', protect, adminOnly, async (req, res) => {
    try {
        const orders = await Order.find().sort({ createdAt: -1 })
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// Update order status — admin only
router.put('/:id/status', protect, adminOnly, async (req, res) => {
    try {
        const { status } = req.body

        const allowedStatuses = [
            'Pending',
            'Processing',
            'Shipped',
            'Delivered',
            'Cancelled'
        ]

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: 'Invalid order status'
            })
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!order) {
            return res.status(404).json({
                message: 'Order not found'
            })
        }

        res.json({
            message: 'Order status updated successfully!',
            order
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router
