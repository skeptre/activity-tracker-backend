const { logger } = require('../services/logger.service');

// Custom error classes
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
        this.statusCode = 400;
    }
}

class AuthenticationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'AuthenticationError';
        this.statusCode = 401;
    }
}

class ForbiddenError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ForbiddenError';
        this.statusCode = 403;
    }
}

class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = 'NotFoundError';
        this.statusCode = 404;
    }
}

// Error handling middleware
const errorHandler = (err, req, res, next) => {
    // Log the error
    logger.error({
        type: 'error',
        name: err.name,
        message: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    // Determine status code
    const statusCode = err.statusCode || 500;

    // Create error response
    const errorResponse = {
        success: false,
        error: {
            code: err.name || 'INTERNAL_ERROR',
            message: statusCode === 500 && process.env.NODE_ENV === 'production'
                ? 'Internal server error'
                : err.message
        }
    };

    // Add stack trace in development
    if (process.env.NODE_ENV === 'development' && err.stack) {
        errorResponse.error.stack = err.stack;
    }

    res.status(statusCode).json(errorResponse);
};

// Not found middleware
const notFoundHandler = (req, res) => {
    const error = new NotFoundError('Resource not found');
    res.status(404).json({
        success: false,
        error: {
            code: 'NOT_FOUND',
            message: error.message
        }
    });
};

module.exports = {
    ValidationError,
    AuthenticationError,
    ForbiddenError,
    NotFoundError,
    errorHandler,
    notFoundHandler
}; 