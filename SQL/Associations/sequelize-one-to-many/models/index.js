const sequelize = require('../config/database');
const User = require('./User');
const Post = require('./post');

// Both directions use the same column in Posts.
User.hasMany(Post, {
  foreignKey: 'userId',
  as: 'posts',
  onDelete: 'RESTRICT'
});

Post.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
  onDelete: 'RESTRICT'
});

module.exports = { sequelize, User, Post };