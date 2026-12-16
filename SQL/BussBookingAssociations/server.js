require("dotenv").config();

const express = require("express");
const { sequelize } = require("./models");

const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const errorHandler = require("./middleware/errorHandler");

const app = express();

const PORT = process.env.PORT || 3000;

app.disable("x-powered-by");

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Bus Booking API is running"
    });
});

app.use("/users", userRoutes);
app.use("/buses", busRoutes);
app.use("/bookings", bookingRoutes);

// Handle undefined routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Centralized error handler
app.use(errorHandler);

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
        console.error("Server startup failed:", error.message);

        await sequelize.close().catch(console.error);

        process.exit(1);
    }
}

startServer();