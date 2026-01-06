const app = require('./app');
const mongoose = require('mongoose');

// MongoDB Atlas connection string (from user attachment)
const DB = 'mongodb+srv://aj655151_db_user:rQn3qNplq8eAu8z5@cluster0.nblke2g.mongodb.net/smile-automation?retryWrites=true&w=majority';

mongoose.connect(DB)
  .then(() => {
    console.log('MongoDB connected successfully');
    app.listen(8000, () => {
      console.log('server created on port 8000');
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });