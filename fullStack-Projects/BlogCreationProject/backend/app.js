require("dotenv").config();

const express = require("express");
const path = require("path");

const { sequelize } = require("./models");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "100kb" }));

// API routes
app.use("/api/blogs", blogRoutes);

// Serve frontend
app.use(
    express.static(
        path.join(__dirname, "../frontend")
    )
);

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request is too large"
        });
    }

    console.error(error);

    res.status(500).json({
        message: "Internal server error"
    });
});

// Connect database and start server

async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("Database connected successfully");

        await sequelize.sync();

        console.log("Tables created successfully");

        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();