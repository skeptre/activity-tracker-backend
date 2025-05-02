const db = require('../../database');

/**
 * Check database connectivity
 * @returns {Promise<boolean>} Whether database is connected
 */
const checkDatabaseConnection = async () => {
    return new Promise((resolve, reject) => {
        db.get('SELECT 1', [], (err) => {
            if (err) reject(err);
            resolve(true);
        });
    });
};

/**
 * Get database metrics
 * @returns {Promise<Object>} Database metrics
 */
const getDatabaseMetrics = async () => {
    return new Promise((resolve, reject) => {
        db.get('PRAGMA database_size;', [], (err, result) => {
            if (err) reject(err);
            resolve(result);
        });
    });
};

/**
 * Get user count
 * @returns {Promise<number>} Number of users
 */
const getUserCount = async () => {
    return new Promise((resolve, reject) => {
        db.get('SELECT COUNT(*) as count FROM users', [], (err, result) => {
            if (err) reject(err);
            resolve(result ? result.count : 0);
        });
    });
};

/**
 * Get activity count
 * @returns {Promise<number>} Number of activities
 */
const getActivityCount = async () => {
    return new Promise((resolve, reject) => {
        db.get('SELECT COUNT(*) as count FROM activities', [], (err, result) => {
            if (err) reject(err);
            resolve(result ? result.count : 0);
        });
    });
};

/**
 * Get today's activity count
 * @returns {Promise<number>} Number of activities today
 */
const getTodayActivityCount = async () => {
    return new Promise((resolve, reject) => {
        db.get(
            'SELECT COUNT(*) as count FROM activities WHERE DATE(date) = DATE("now")', 
            [], 
            (err, result) => {
                if (err) reject(err);
                resolve(result ? result.count : 0);
            }
        );
    });
};

/**
 * Get database tables information
 * @returns {Promise<Array>} Tables information
 */
const getTablesInfo = async () => {
    return new Promise((resolve, reject) => {
        db.all(
            `SELECT 
                name, 
                'table' as type,
                (SELECT COUNT(*) FROM sqlite_master WHERE type='index' AND tbl_name=name) as index_count
            FROM 
                sqlite_master 
            WHERE 
                type='table' AND 
                name NOT LIKE 'sqlite_%'`, 
            [], 
            (err, rows) => {
                if (err) reject(err);
                resolve(rows);
            }
        );
    });
};

module.exports = {
    checkDatabaseConnection,
    getDatabaseMetrics,
    getUserCount,
    getActivityCount,
    getTodayActivityCount,
    getTablesInfo
}; 