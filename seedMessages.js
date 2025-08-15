const mongoose = require('mongoose');
const Message = require('../backend/models/Message');

mongoose.connect('mongodb://127.0.0.1:27017/ecosla');

const messages = [
  { sender: 'Alice', receiver: 'Bob', content: 'Hi Bob!' },
  { sender: 'Bob', receiver: 'Alice', content: 'Hello Alice!' }
];

Message.insertMany(messages).then(() => {
  console.log('Messages seeded');
  mongoose.connection.close();
});
