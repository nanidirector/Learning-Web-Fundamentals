const {
    ValidationError,
    UniqueConstraintError,
    ForeignKeyConstraintError
} = require("sequelize");

const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON request body"
        });
    }

    if (err instanceof UniqueConstraintError) {
        return res.status(409).json({
            message: "Record already exists"
        });
    }

    if (err instanceof ForeignKeyConstraintError) {
        return res.status(409).json({
            message: "Invalid or conflicting related record"
        });
    }

    if (err instanceof ValidationError) {
        return res.status(400).json({
            message: "Validation failed",
            errors: err.errors.map(error => error.message)
        });
    }

    if (err.statusCode) {
        return res.status(err.statusCode).json({
            message: err.message
        });
    }

    console.error(err);

    return res.status(500).json({
        message: "Internal server error"
    });
};

module.exports = errorHandler;