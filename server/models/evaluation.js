const mongoose = require('mongoose');

const EvaluationSchema = new mongoose.Schema({
  brand: String,
  category: String,
  status: String,
  suggested_price: Number,
  price_range: {
    min: Number,
    max: Number
  },
  motivation: String,
  selling_tips: [String],
  image_url: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Evaluation', EvaluationSchema);