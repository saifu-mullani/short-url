const mongoose = require('mongoose');

const urlDetailsSchema = new mongoose.Schema(
  {
    redirectUrl: { type: String, required: true },
    shortId: { type: String, required: true, unique: true },
    clicks: { type: Number, required: false, default:0},
  },
  { timestamps: true } 
);

module.exports = mongoose.model('url_details', urlDetailsSchema, 'url_details');
