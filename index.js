const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const port = process.env.PORT || 3001 ;

const server = express.Router();

// Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("MongoDB connection error:", err));

server.use('/api/auth', authRoutes);
server.use('/api/admin', adminRoutes);


server.listen(process.env.PORT, (err) => {
    if (!err) {
        console.log(`Server running on: http://localhost:${PORT}`);
    } else {
        console.log("Error.... ", err);
    }
});
