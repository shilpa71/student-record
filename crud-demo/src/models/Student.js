const mongoose = require('mongoose');

// Define schema
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  subjects: {
    type: [String],
    required: true
  }
});

// Create and export model
module.exports = mongoose.model('Student', studentSchema);