const mongoose = require('mongoose');

const errorSchema = new mongoose.Schema({
  chapter: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

const Error = mongoose.model('Error', errorSchema);

module.exports = Error;