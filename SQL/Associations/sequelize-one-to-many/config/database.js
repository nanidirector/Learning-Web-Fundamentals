const path = require('node:path');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: process.env.NODE_ENV === 'test'
    ? ':memory:'
    : path.join(__dirname, '..', 'blog.sqlite'),
  logging: false,
  define: { timestamps: false }
});

module.exports = sequelize;