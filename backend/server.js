require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// DB Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/evently')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
    if (!process.env.MONGODB_URI) console.warn('⚠️ MONGODB_URI is not set in .env. Using local default.');
    console.error('Tutorial: https://www.mongodb.com/docs/manual/tutorial/install-mongodb-on-windows/');
  });

// Routes
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/events', require('./routes/eventRoutes'));
app.use('/api/tickets', require('./routes/ticketRoutes'));
app.use('/api/attendees', require('./routes/attendeeRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));

// 404 Handler
app.use((req, res) => {
  console.log(`🟡 404 - Not Found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ success: false, message: 'API Route Not Found' });
});

process.on('unhandledRejection', (err) => console.log('🔴 Unhandled Rejection:', err));
process.on('uncaughtException', (err) => console.log('🔴 Uncaught Exception:', err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
