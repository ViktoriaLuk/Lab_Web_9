require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {

        console.log('MongoDB connected');

        app.listen(process.env.PORT || 3000, () => {
            console.log(`Server running on port ${process.env.PORT}`);
        });

    })
    .catch((err) => {
        console.log(err);
    });