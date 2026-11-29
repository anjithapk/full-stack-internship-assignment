
require('dotenv').config()

const mongoose = require('mongoose')
const User = require('../models/User')

const makeAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)

        const email = 'anjithatest@gmail.com'

        const user = await User.findOneAndUpdate(
            { email: email.toLowerCase() },
            { role: 'admin' },
            { new: true }
        )

        if (!user) {
            console.log('User not found. Check the email address.')
        } else {
            console.log(`${user.email} is now a MIRAYA admin!`)
        }

    } catch (error) {
        console.error('Error:', error.message)
    } finally {
        await mongoose.disconnect()
    }
}

makeAdmin()
