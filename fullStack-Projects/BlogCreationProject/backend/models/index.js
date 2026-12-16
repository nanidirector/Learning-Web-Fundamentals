const sequelize = require("../config/database");

const Blog = require("./blog");
const Comment = require("./comment");

// One blog can have many comments

Blog.hasMany(Comment, {
    foreignKey: "blogId",
    as: "comments",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

// Each comment belongs to one blog

Comment.belongsTo(Blog, {
    foreignKey: "blogId",
    as: "blog",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
});

module.exports = {
    sequelize,
    Blog,
    Comment
};