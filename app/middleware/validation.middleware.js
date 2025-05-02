const Joi = require('joi');
const { ValidationError } = require('./error.middleware');

// Validation schemas
const schemas = {
    // Rankings validation schemas
    updateSteps: Joi.object({
        userId: Joi.number().required(),
        steps: Joi.number().min(0).max(100000).required(),
        date: Joi.date().max('now').iso().required()
    }),

    // Pagination validation schema
    pagination: Joi.object({
        page: Joi.number().min(1).default(1),
        pageSize: Joi.number().min(1).max(100).default(20)
    }),

    // User ID parameter validation
    userId: Joi.object({
        userId: Joi.number().required()
    })
};

// Validation middleware factory
const validate = (schema, property) => {
    return (req, res, next) => {
        const { error } = schema.validate(req[property], { 
            abortEarly: false,
            stripUnknown: true,
            convert: true
        });
        
        if (error) {
            const message = error.details
                .map(detail => detail.message)
                .join(', ');
            throw new ValidationError(message);
        }
        
        next();
    };
};

// Common validation middleware
const validatePagination = validate(schemas.pagination, 'query');
const validateUserId = validate(schemas.userId, 'params');
const validateStepsUpdate = validate(schemas.updateSteps, 'body');

module.exports = {
    schemas,
    validate,
    validatePagination,
    validateUserId,
    validateStepsUpdate
}; 