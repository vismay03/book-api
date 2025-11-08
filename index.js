const express = require('express')
const cors = require('cors')
const { body, validationResult } = require('express-validator');
const app = express()
const mongoose = require('mongoose');
require('dotenv').config();

app.use(cors())
app.use(express.json())
app.get('/', (req, res) => {
    res.send('Welcome to Book API')
})

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log('Connected to MongoDB')
}).catch((error) => {
    console.log(error)
})

// Import routes
const authRoutes = require('./routes/authRoutes');
const bookRoutes = require('./routes/bookRoutes');
const auth = require('./middleware/authMiddleware');

app.use('/api/auth', authRoutes);
app.use('/api/books', auth, bookRoutes);

app.listen(3000, () => {
    console.log('Server is running on port 3000')
})



