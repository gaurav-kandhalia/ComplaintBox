const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true,
      trim: true,
      enum:["Nursery","LKG","UKG","1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th"]
    },
    section: {
        type: String,
        required: true,
        trim: true,
        enum:["Rose","Yellow","Voilet","Green","Blue","Red"]
      },
    floor: {
      type: Number,
      required: true,
      trim: true,
      enum:[0,1,2,3]
    },
    complaint: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['Pending', 'Resolved'],
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Complaint', complaintSchema);