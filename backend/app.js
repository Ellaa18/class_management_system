const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
// const userRoutes = require('./routes/userRoutes'); // later

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
// app.use('/api/users', userRoutes);

app.get('/', (req, res) => res.send('Class Management API is running'));

module.exports = app;
