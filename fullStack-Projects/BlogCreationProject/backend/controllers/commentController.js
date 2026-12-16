const { Blog, Comment } = require("../models");

// ADD COMMENT

exports.createComment = async (req, res, next) => {
    try {
        const blogId = Number(req.params.blogId);
        const { content } = req.body || {};

        if (!Number.isSafeInteger(blogId) || blogId < 1) {
            return res.status(400).json({
                message: "Invalid blog ID"
            });
        }

        if (
            typeof content !== "string" ||
            !content.trim() ||
            content.trim().length > 1000
        ) {
            return res.status(400).json({
                message: "Enter a valid comment"
            });
        }

        const blog = await Blog.findByPk(blogId);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        const comment = await Comment.create({
            blogId,
            content: content.trim()
        });

        res.status(201).json(comment);

    } catch (error) {
        next(error);
    }
};

// DELETE COMMENT

exports.deleteComment = async (req, res, next) => {
    try {
        const blogId = Number(req.params.blogId);
        const commentId = Number(req.params.commentId);

        if (
            !Number.isSafeInteger(blogId) ||
            !Number.isSafeInteger(commentId) ||
            blogId < 1 ||
            commentId < 1
        ) {
            return res.status(400).json({
                message: "Invalid blog or comment ID"
            });
        }

        const deleted = await Comment.destroy({
            where: {
                id: commentId,
                blogId: blogId
            }
        });

        if (!deleted) {
            return res.status(404).json({
                message: "Comment not found"
            });
        }

        res.status(200).json({
            message: "Comment deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};