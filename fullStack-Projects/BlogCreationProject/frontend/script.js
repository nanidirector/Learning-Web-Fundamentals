const API_URL = "/api/blogs";

// DOM elements

const blogForm = document.getElementById("blogForm");
const blogList = document.getElementById("blogList");
const blogDetails = document.getElementById("blogDetails");

const commentForm = document.getElementById("commentForm");
const commentInput = document.getElementById("commentInput");
const commentList = document.getElementById("commentList");

const message = document.getElementById("message");

let selectedBlogId = null;
let isBusy = false;

// API request helper

async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}

// Display messages

function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Prevent multiple overlapping requests

async function performAction(action) {
    if (isBusy) return;

    isBusy = true;

    document.querySelectorAll("button").forEach(button => {
        button.disabled = true;
    });

    try {
        await action();

    } catch (error) {
        showMessage(error.message, "error");

    } finally {
        isBusy = false;

        document.querySelectorAll("button").forEach(button => {
            button.disabled = false;
        });
    }
}

// CREATE BLOG

blogForm.addEventListener("submit", event => {
    event.preventDefault();

    performAction(async () => {
        const blog = {
            title: document.getElementById("title").value.trim(),
            author: document.getElementById("author").value.trim(),
            content: document.getElementById("content").value.trim()
        };

        await apiRequest(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(blog)
        });

        blogForm.reset();

        await loadBlogs();

        showMessage("Blog created successfully!", "success");
    });
});

// GET ALL BLOGS

async function loadBlogs() {
    const blogs = await apiRequest(API_URL);

    blogList.replaceChildren();

    if (blogs.length === 0) {
        blogList.textContent = "No blogs created yet.";
        return;
    }

    blogs.forEach(blog => {
        const div = document.createElement("div");
        div.className = "blog-item";

        const title = document.createElement("h3");
        title.textContent = blog.title;

        const author = document.createElement("p");
        author.className = "author";
        author.textContent = `By ${blog.author}`;

        const preview = document.createElement("p");
        preview.textContent =
            blog.content.length > 150
                ? blog.content.slice(0, 150) + "..."
                : blog.content;

        const count = document.createElement("p");
        count.textContent = `${blog.comments.length} comments`;

        const button = document.createElement("button");
        button.textContent = "Read Blog";
        button.disabled = isBusy;

        button.addEventListener("click", () => {
            performAction(async () => {
                if (selectedBlogId !== blog.id) {
                    commentForm.reset();
                }

                await openBlog(blog.id);

                blogDetails.scrollIntoView({
                    behavior: "smooth"
                });
            });
        });

        div.append(title, author, preview, count, button);

        blogList.appendChild(div);
    });
}

// OPEN INDIVIDUAL BLOG

async function openBlog(blogId) {
    const blog = await apiRequest(`${API_URL}/${blogId}`);

    selectedBlogId = blog.id;

    document.getElementById("detailTitle")
        .textContent = blog.title;

    document.getElementById("detailAuthor")
        .textContent = `By ${blog.author}`;

    document.getElementById("detailContent")
        .textContent = blog.content;

    blogDetails.hidden = false;

    renderComments(blog.comments);
}

// DISPLAY COMMENTS

function renderComments(comments) {
    commentList.replaceChildren();

    if (comments.length === 0) {
        commentList.textContent = "No comments yet.";
        return;
    }

    comments.forEach(comment => {
        const div = document.createElement("div");
        div.className = "comment-item";

        const text = document.createElement("p");
        text.textContent = comment.content;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.disabled = isBusy;

        deleteButton.addEventListener("click", () => {
            deleteComment(comment.blogId, comment.id);
        });

        div.append(text, deleteButton);

        commentList.appendChild(div);
    });
}

// ADD COMMENT

commentForm.addEventListener("submit", event => {
    event.preventDefault();

    if (selectedBlogId === null) return;

    performAction(async () => {
        const blogId = selectedBlogId;

        const comment = {
            content: commentInput.value.trim()
        };

        await apiRequest(
            `${API_URL}/${blogId}/comments`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(comment)
            }
        );

        commentForm.reset();

        await openBlog(blogId);
        await loadBlogs();

        showMessage("Comment added successfully!", "success");
    });
});

// DELETE COMMENT

function deleteComment(blogId, commentId) {
    if (isBusy) return;

    if (!confirm("Delete this comment?")) return;

    performAction(async () => {
        await apiRequest(
            `${API_URL}/${blogId}/comments/${commentId}`,
            {
                method: "DELETE"
            }
        );

        await openBlog(blogId);
        await loadBlogs();

        showMessage("Comment deleted successfully!", "success");
    });
}

// CLOSE BLOG

document.getElementById("closeBlog")
    .addEventListener("click", () => {
        selectedBlogId = null;
        blogDetails.hidden = true;
        commentForm.reset();
    });

// LOAD ALL BLOGS ON PAGE REFRESH

performAction(loadBlogs);