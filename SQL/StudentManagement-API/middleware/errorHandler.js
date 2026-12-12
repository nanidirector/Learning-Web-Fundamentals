
const errorHandler = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    // Duplicate email
    if (err.code === 'ER_DUP_ENTRY') {
        statusCode = 409;
        message = 'Email already exists. Please use another email.';
    }

    // Invalid SQL or database errors
    if (err.code && err.code.startsWith('ER_')) {
        console.error('[DATABASE ERROR]', err);
        statusCode = 500;
        message = 'Database operation failed';
    }

    console.error('[ERROR]', {
        method: req.method,
        url: req.originalUrl,
        message: err.message
    });

    res.status(statusCode).json({
        success: false,
        message,
        ...(process.env.NODE_ENV === 'development' && {
            stack: err.stack
        })
    });
};

module.exports = errorHandler;
