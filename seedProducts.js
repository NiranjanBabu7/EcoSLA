const mongoose = require('mongoose');
const Product = require('../backend/models/Product');

mongoose.connect('mongodb://127.0.0.1:27017/ecosla');

const products = [
  { name: 'Organic Honey', description: 'Local honey', price: 10, seller: 'Alice' },
  { name: 'Handmade Soap', description: 'Natural ingredients', price: 5, seller: 'Bob' }
];

Product.insertMany(products).then(() => {
  console.log('Products seeded');
  mongoose.connection.close();
});
