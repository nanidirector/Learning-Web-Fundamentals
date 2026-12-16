const express = require("express");

const blogController = require(
    "../controllers/blogController"
);

const commentController = require(
    "../controllers/commentController"
);

const router = express.Router();

// Blog routes

router.post("/", blogController.createBlog);

router.get("/", blogController.getAllBlogs);

router.get("/:id", blogController.getBlogById);

// Comment routes

router.post(
    "/:blogId/comments",
    commentController.createComment
);

router.delete(
    "/:blogId/comments/:commentId",
    commentController.deleteComment
);

module.exports = router;