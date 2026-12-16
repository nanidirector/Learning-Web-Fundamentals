require("dotenv").config();

const express = require("express");
const path = require("path");
const { ValidationError } = require("sequelize");

const sequelize = require("./config/database");
const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.disable("x-powered-by");

app.use(express.json({ limit: "100kb" }));

// API routes
app.use("/api/expenses", expenseRoutes);

// Serve frontend files
app.use(
    express.static(
        path.join(__dirname, "../frontend")
    )
);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handling
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request"
        });
    }

    if (error.type === "entity.too.large") {
        return res.status(413).json({
            message: "Request body is too large"
        });
    }

    if (error instanceof ValidationError) {
        return res.status(400).json({
            message: error.errors[0].message
        });
    }

    console.error(error);

    return res.status(500).json({
        message: "Internal server error"
    });
});

// Start server
async function startServer() {
    try {
        await sequelize.authenticate();

        console.log("MySQL connected successfully");

        await sequelize.sync();

        console.log("Database synchronized successfully");

        app.listen(PORT, () => {
            console.log(
                `Server running at http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error(
            "Server startup failed:",
            error.message
        );

        await sequelize.close().catch(console.error);

        process.exit(1);
    }
}

startServer();