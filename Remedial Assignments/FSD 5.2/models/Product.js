const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, trim: true, default: '' },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, trim: true, default: '' },
  category: { type: String, trim: true, default: 'General' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date }
});

productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
