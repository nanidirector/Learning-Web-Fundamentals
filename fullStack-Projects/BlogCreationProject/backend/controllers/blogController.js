const { Blog, Comment } = require("../models");

// CREATE BLOG

exports.createBlog = async (req, res, next) => {
    try {
        const { title, author, content } = req.body || {};

        if (
            typeof title !== "string" ||
            typeof author !== "string" ||
            typeof content !== "string" ||
            !title.trim() ||
            !author.trim() ||
            !content.trim() ||
            title.trim().length > 255 ||
            author.trim().length > 100 ||
            content.trim().length > 10000
        ) {
            return res.status(400).json({
                message: "Enter valid title, author and content"
            });
        }

        const blog = await Blog.create({
            title: title.trim(),
            author: author.trim(),
            content: content.trim()
        });

        res.status(201).json(blog);

    } catch (error) {
        next(error);
    }
};

// GET ALL BLOGS

exports.getAllBlogs = async (req, res, next) => {
    try {
        const blogs = await Blog.findAll({
            include: {
                model: Comment,
                as: "comments",
                attributes: ["id"]
            },
            order: [["id", "DESC"]]
        });

        res.status(200).json(blogs);

    } catch (error) {
        next(error);
    }
};

// GET ONE BLOG WITH ITS COMMENTS

exports.getBlogById = async (req, res, next) => {
    try {
        const blogId = Number(req.params.id);

        if (!Number.isSafeInteger(blogId) || blogId < 1) {
            return res.status(400).json({
                message: "Invalid blog ID"
            });
        }

        const blog = await Blog.findByPk(blogId, {
            include: {
                model: Comment,
                as: "comments"
            }
        });

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json(blog);

    } catch (error) {
        next(error);
    }
};