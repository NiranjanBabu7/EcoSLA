const mongoose = require('mongoose');
const Event = require('../backend/models/Event');

mongoose.connect('mongodb://127.0.0.1:27017/ecosla');

const events = [
  { title: 'Community Cleanup', description: 'Beach cleaning', date: new Date(), location: 'Beach Park' },
  { title: 'Tree Plantation', description: 'Plant trees in local area', date: new Date(), location: 'Central Park' }
];

Event.insertMany(events).then(() => {
  console.log('Events seeded');
  mongoose.connection.close();
});
