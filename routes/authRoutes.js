const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
require('dotenv').config()

const router = express.Router();

// register a user
router.post('/register', async (req, res) => {
    try {
        const { username, email, password } = req.body

        // check if user exist 
        const existingUser = await User.findOne({ email })
        if (existingUser) return res.status(400).json({ message: 'User already exist' })
        
        // hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // create user
        const user = await User.create({ username, email, password: hashedPassword })
        res.status(201).json({ message: 'User created successfully' , user })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body

        // check if user exist
        const user = await User.findOne({ email })
        if (!user) return res.status(404).json({ message: 'User not found' })

        // check if password is correct
        const isPasswordCorrect = await bcrypt.compare(password, user.password)
        if (!isPasswordCorrect) return res.status(400).json({ message: 'Invalid credentials' })

        // create token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

        res.status(200).json({ message: 'Login successful', user, token })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

module.exports = router
    