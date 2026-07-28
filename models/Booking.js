const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    customer:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    therapistId:   { type: Number, required: true },
    therapistName: { type: String, required: true },
    service:       { type: String, required: true },
    date:          { type: String, required: true },
    time:          { type: String, required: true },
    duration:      { type: Number, enum: [60, 90], required: true },
    price:         { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'cancelled', 'completed'],
      default: 'confirmed'
    },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
