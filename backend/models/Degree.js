const mongoose = require('mongoose');

const degreeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  }
});

module.exports = mongoose.model('Degree', degreeSchema);