// app_server/models/seed.js

// Bring in the DB connection (this connects mongoose)
const mongoose = require('./db');

// Bring in the Trip model that you exported from travlr.js
const Trip = require('./travlr');

// Read seed data from json file
const fs = require('fs');
const trips = JSON.parse(
  fs.readFileSync('./data/trips.json', 'utf8')   // from app_server/models → ../../data
);

// Delete any existing records, then insert seed data
const seedDB = async () => {
  console.log('Trip type:', typeof Trip);
  console.log('Has deleteMany:', typeof Trip.deleteMany);

  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

// Close the MongoDB connection and exit
seedDB()
  .then(async () => {
    console.log('Seeding complete');
    await mongoose.connection.close();
    process.exit(0);
  })
  .catch(err => {
    console.error('Error seeding DB:', err);
    mongoose.connection.close(() => process.exit(1));
  });