const express  = require('express');
const Booking  = require('../models/Booking');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();
router.use(protect);

router.post('/', async (req, res) => {
  try {
    const { therapistId, therapistName, service, date, time, duration, price, notes } = req.body;
    if (!therapistId || !service || !date || !time || !duration || !price)
      return res.status(400).json({ error: 'Missing required booking fields' });
    const booking = await Booking.create({ customer: req.user._id, therapistId, therapistName, service, date, time, duration, price, notes });
    await booking.populate('customer', 'name email');
    res.status(201).json({ message: 'Booking confirmed!', booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/my', async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find().populate('customer', 'name email').sort({ createdAt: -1 });
    res.json({ bookings, total: bookings.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/status', adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['pending', 'confirmed', 'cancelled', 'completed'];
    if (!allowed.includes(status))
      return res.status(400).json({ error: `Status must be one of: ${allowed.join(', ')}` });
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate('customer', 'name email');
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    res.json({ message: 'Booking updated', booking });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ error: 'Booking not found' });
    const isOwner = booking.customer.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin)
      return res.status(403).json({ error: 'Not authorised to cancel this booking' });
    await booking.deleteOne();
    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
