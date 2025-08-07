const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const Package = require('./models/Package');

const packages = [
  { name: 'gold', amount: 10000, commission: 10 },
  { name: 'silver', amount: 5000, commission: 10 },
  { name: 'bronze', amount: 1000, commission: 10 },
  { name: 'platinum', amount: 3000, commission: 10 }
];

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    await Package.deleteMany({}); // Optional: clear existing packages
    await Package.insertMany(packages);
    console.log('Packages seeded successfully');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error seeding packages:', err);
    process.exit(1);
  });
