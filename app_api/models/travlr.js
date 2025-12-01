// app_server/models/travlr.js
const mongoose = require('mongoose');

// Define the Trip schema
const tripSchema = new mongoose.Schema({
  code:       { type: String, required: true, index: true },
  name:       { type: String, required: true, index: true },
  length:     { type: String, required: true },
  start:      { type: Date,   required: true },
  resort:     { type: String, required: true },
  perPerson:  { type: Number, required: true },  // use Number so you can sort, etc.
  image:      { type: String, required: true },
  description:{ type: String, required: true }
});

// Register and export the model
const Trip = mongoose.model('trips', tripSchema);
module.exports = Trip;