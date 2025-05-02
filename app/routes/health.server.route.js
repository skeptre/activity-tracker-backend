const NodeCache = require('node-cache');
const healthModel = require('../models/health.server.model');
const { logger } = require('../services/logger.service');

// Simple cache test
const healthCache = new NodeCache({ stdTTL: 60 });

module.exports = (app) => {
    // Basic health check
    app.get('/health', async (req, res) => {
        try {
            // Test database connection
            await healthModel.checkDatabaseConnection();

            // Test cache
            const testKey = 'health_test';
            healthCache.set(testKey, 'ok');
            const cacheTest = healthCache.get(testKey);

            // Get system metrics
            const metrics = {
                uptime: process.uptime(),
                timestamp: Date.now(),
                memory: process.memoryUsage(),
                cpu: process.cpuUsage()
            };

            res.status(200).json({
                success: true,
                data: {
                    status: 'healthy',
                    database: 'connected',
                    cache: cacheTest === 'ok' ? 'working' : 'error',
                    metrics
                }
            });
        } catch (error) {
            logger.error('Health check failed:', error);
            res.status(503).json({
                success: false,
                error: {
                    code: 'SERVICE_UNHEALTHY',
                    message: 'Service is not healthy',
                    details: {
                        database: error.message
                    }
                }
            });
        }
    });

    // Detailed health metrics
    app.get('/health/metrics', async (req, res) => {
        try {
            // Get metrics from model
            const [
                dbMetrics,
                userCount,
                activityCount,
                todayActivityCount,
                tablesInfo
            ] = await Promise.all([
                healthModel.getDatabaseMetrics(),
                healthModel.getUserCount(),
                healthModel.getActivityCount(),
                healthModel.getTodayActivityCount(),
                healthModel.getTablesInfo()
            ]);

            // Get cache metrics
            const cacheStats = healthCache.getStats();

            // Get system metrics
            const metrics = {
                system: {
                    uptime: process.uptime(),
                    timestamp: Date.now(),
                    memory: process.memoryUsage(),
                    cpu: process.cpuUsage(),
                    nodeVersion: process.version,
                    platform: process.platform
                },
                database: {
                    size: dbMetrics,
                    connected: true,
                    tables: tablesInfo,
                    stats: {
                        users: userCount,
                        activities: {
                            total: activityCount,
                            today: todayActivityCount
                        }
                    }
                },
                cache: {
                    keys: healthCache.keys().length,
                    hits: cacheStats.hits,
                    misses: cacheStats.misses,
                    hitRate: cacheStats.hits / (cacheStats.hits + cacheStats.misses || 1)
                }
            };

            res.status(200).json({
                success: true,
                data: metrics
            });
        } catch (error) {
            logger.error('Health metrics check failed:', error);
            res.status(503).json({
                success: false,
                error: {
                    code: 'METRICS_UNAVAILABLE',
                    message: 'Could not retrieve health metrics',
                    details: error.message
                }
            });
        }
    });
}; 