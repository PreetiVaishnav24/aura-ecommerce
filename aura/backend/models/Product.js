const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true, index: true },
  price:       { type: Number, required: true, min: 0, index: true },
  description: { type: String, required: true },
  image:       { type: String, required: true },
  category:    { type: String, default: 'General', index: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
