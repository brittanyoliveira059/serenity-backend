const express     = require('express');
const cors        = require('cors');
const morgan      = require('morgan');
const helmet      = require('helmet');
const dotenv      = require('dotenv');
const mongoose    = require('mongoose');

dotenv.config();

const authRoutes      = require('./routes/auth');
const bookingRoutes   = require('./routes/bookings');
const therapistRoutes = require('./routes/therapists');
const userRoutes      = require('./routes/users');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth',       authRoutes);
app.use('/api/bookings',   bookingRoutes);
app.use('/api/therapists', therapistRoutes);
app.use('/api/users',      userRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Serenity API is running 🌿' });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
