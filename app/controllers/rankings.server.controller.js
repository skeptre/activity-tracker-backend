const NodeCache = require('node-cache');
const rankingsModel = require('../models/rankings.server.model');
const { logger } = require('../services/logger.service');

// Cache configuration (TTL: 5 minutes)
const rankingsCache = new NodeCache({ stdTTL: 300 });
const CACHE_KEY_TODAY = 'rankings_today';
const CACHE_KEY_POSITIONS = 'user_positions';
const DEFAULT_PAGE_SIZE = 20;

// Validation constants
const MAX_STEPS_PER_DAY = 100000; // Maximum realistic steps per day

/**
 * Validate step count data
 */
const validateStepData = (steps, date) => {
    const errors = [];
    
    // Validate steps
    if (typeof steps !== 'number' || steps < 0) {
        errors.push('Steps must be a positive number');
    }
    if (steps > MAX_STEPS_PER_DAY) {
        errors.push(`Steps cannot exceed ${MAX_STEPS_PER_DAY}`);
    }

    // Validate date
    const stepDate = new Date(date);
    const today = new Date();
    if (isNaN(stepDate.getTime())) {
        errors.push('Invalid date format');
    }
    if (stepDate > today) {
        errors.push('Future dates are not allowed');
    }

    return errors;
};

/**
 * Clear cache for a specific date
 */
const clearRankingsCache = () => {
    const keys = rankingsCache.keys();
    keys.forEach(key => {
        if (key.startsWith(CACHE_KEY_TODAY) || key.startsWith(CACHE_KEY_POSITIONS)) {
            rankingsCache.del(key);
        }
    });
};

/**
 * Update user's step count
 */
exports.updateSteps = async (req, res) => {
    try {
        const { userId, steps, date } = req.body;
        logger.info(`Updating steps for user ${userId}: ${steps} steps on ${date}`);

        // Validate input
        const validationErrors = validateStepData(steps, date);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'VALIDATION_ERROR',
                    message: validationErrors.join(', ')
                }
            });
        }

        // Check if user exists
        const userExists = await rankingsModel.userExists(userId);
        if (!userExists) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found'
                }
            });
        }

        // Update or insert step count
        await rankingsModel.updateSteps(userId, steps, date);

        // Clear cache for updated rankings
        clearRankingsCache();

        res.status(200).json({
            success: true,
            data: { message: 'Steps updated successfully' }
        });

    } catch (error) {
        logger.error('Error updating steps:', error);
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_ERROR',
                message: 'Internal server error'
            }
        });
    }
};

/**
 * Get today's rankings with pagination
 * Route: GET /api/rankings
 */
exports.getTodayRankings = async (req, res) => {
    try {
        logger.info('Rankings request received. Auth user ID:', req.user_id);
        logger.info('Query params:', req.query);
        
        const page = parseInt(req.query.page) || 1;
        const pageSize = parseInt(req.query.pageSize) || DEFAULT_PAGE_SIZE;
        
        if (page < 1 || pageSize < 1 || pageSize > 100) {
            return res.status(400).json({
                success: false,
                error: {
                    code: 'INVALID_PAGINATION',
                    message: 'Invalid pagination parameters'
                }
            });
        }

        logger.info(`Fetching rankings with page ${page}, pageSize ${pageSize}`);

        // Try to get from cache first
        const cacheKey = `${CACHE_KEY_TODAY}_${page}_${pageSize}`;
        const cachedRankings = rankingsCache.get(cacheKey);
        
        if (cachedRankings) {
            logger.info('Rankings found in cache');
            return res.status(200).json({
                success: true,
                data: cachedRankings
            });
        }

        logger.info('Rankings not found in cache, querying database');

        // Get rankings from model
        const response = await rankingsModel.getTodayRankings(page, pageSize);

        // Store in cache
        rankingsCache.set(cacheKey, response);

        res.status(200).json({
            success: true,
            data: response
        });
    } catch (error) {
        logger.error('Error fetching rankings:', error);
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_ERROR',
                message: 'Internal server error'
            }
        });
    }
};

/**
 * Get specific user's current ranking position
 */
exports.getUserPosition = async (req, res) => {
    try {
        // If userId is 'me' or not provided, use the authenticated user's ID
        let userId = req.params.userId;
        logger.info('Request params:', req.params);
        logger.info('Authenticated user ID:', req.user_id);
        
        if (userId === 'me' || !userId) {
            userId = req.user_id;
        }
        
        logger.info('Using user ID for position lookup:', userId);
        
        // Try to get from cache first
        const cacheKey = `${CACHE_KEY_POSITIONS}_${userId}`;
        const cachedPosition = rankingsCache.get(cacheKey);
        
        if (cachedPosition) {
            return res.status(200).json({
                success: true,
                data: { position: cachedPosition }
            });
        }

        // Get position from model
        logger.info('Running query with userId:', userId);
        const result = await rankingsModel.getUserPosition(userId);

        if (!result) {
            return res.status(404).json({
                success: false,
                error: {
                    code: 'USER_NOT_FOUND',
                    message: 'User not found'
                }
            });
        }

        // Store in cache
        rankingsCache.set(cacheKey, result.position);

        res.status(200).json({
            success: true,
            data: {
                position: result.position,
                steps: result.steps
            }
        });
    } catch (error) {
        logger.error('Error fetching user position:', error);
        res.status(500).json({
            success: false,
            error: {
                code: 'INTERNAL_ERROR',
                message: 'Internal server error'
            }
        });
    }
}; 