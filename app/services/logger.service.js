const winston = require('winston');
const path = require('path');

// Define log format
const logFormat = winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
);

// Create logger instance
const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: logFormat,
    transports: [
        // Write all logs to console
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),
        // Write all logs with level 'error' and below to 'error.log'
        new winston.transports.File({
            filename: path.join(__dirname, '../../logs/error.log'),
            level: 'error'
        }),
        // Write all logs to 'combined.log'
        new winston.transports.File({
            filename: path.join(__dirname, '../../logs/combined.log')
        })
    ]
});

// Add request logging middleware
const requestLogger = (req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger.info({
            type: 'request',
            method: req.method,
            url: req.url,
            status: res.statusCode,
            duration,
            userAgent: req.get('user-agent'),
            ip: req.ip
        });
    });
    next();
};

// Add error logging middleware
const errorLogger = (err, req, res, next) => {
    logger.error({
        type: 'error',
        message: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method,
        ip: req.ip
    });
    next(err);
};

// Performance logging
const logPerformance = (operation, duration, metadata = {}) => {
    logger.info({
        type: 'performance',
        operation,
        duration,
        ...metadata
    });
};

// Cache logging
const logCacheOperation = (operation, key, hit = false) => {
    logger.debug({
        type: 'cache',
        operation,
        key,
        hit
    });
};

module.exports = {
    logger,
    requestLogger,
    errorLogger,
    logPerformance,
    logCacheOperation
}; 