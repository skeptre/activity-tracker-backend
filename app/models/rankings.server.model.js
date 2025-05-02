const db = require('../../database');

/**
 * Get today's rankings with pagination
 * @param {number} page - Page number
 * @param {number} pageSize - Items per page
 * @returns {Promise<Object>} Rankings and pagination data
 */
const getTodayRankings = async (page = 1, pageSize = 20) => {
    const offset = (page - 1) * pageSize;
    
    const query = `
        WITH RankedUsers AS (
            SELECT 
                u.user_id as id,
                u.first_name || ' ' || u.last_name as name,
                NULL as profileImage,
                COALESCE(a.steps, 0) as steps,
                ROW_NUMBER() OVER (ORDER BY COALESCE(a.steps, 0) DESC) as position
            FROM users u
            LEFT JOIN activities a ON u.user_id = a.user_id
            AND DATE(a.date) = DATE('now')
        )
        SELECT *
        FROM RankedUsers
        LIMIT ? OFFSET ?;
    `;

    const countQuery = `
        SELECT COUNT(*) as total
        FROM users u
        LEFT JOIN activities a ON u.user_id = a.user_id
        AND DATE(a.date) = DATE('now');
    `;

    // Get total count
    const totalCount = await new Promise((resolve, reject) => {
        db.get(countQuery, [], (err, row) => {
            if (err) reject(err);
            if (!row) {
                resolve(0);
            } else {
                resolve(row.total);
            }
        });
    });

    // Get paginated results
    const rankings = await new Promise((resolve, reject) => {
        db.all(query, [pageSize, offset], (err, rows) => {
            if (err) reject(err);
            resolve(rows);
        });
    });

    return {
        rankings,
        pagination: {
            currentPage: page,
            pageSize,
            totalPages: Math.ceil(totalCount / pageSize),
            totalItems: totalCount
        }
    };
};

/**
 * Get user's position in rankings
 * @param {number} userId - User ID
 * @returns {Promise<Object>} User's position and steps
 */
const getUserPosition = async (userId) => {
    const query = `
        WITH RankedUsers AS (
            SELECT 
                u.user_id as id,
                COALESCE(a.steps, 0) as steps,
                ROW_NUMBER() OVER (ORDER BY COALESCE(a.steps, 0) DESC) as position
            FROM users u
            LEFT JOIN activities a ON u.user_id = a.user_id
            AND DATE(a.date) = DATE('now')
        )
        SELECT position, steps
        FROM RankedUsers
        WHERE id = ?;
    `;

    return new Promise((resolve, reject) => {
        db.get(query, [userId], (err, row) => {
            if (err) reject(err);
            resolve(row);
        });
    });
};

/**
 * Check if user exists
 * @param {number} userId - User ID
 * @returns {Promise<boolean>} Whether user exists
 */
const userExists = async (userId) => {
    const query = 'SELECT user_id FROM users WHERE user_id = ?';
    
    return new Promise((resolve, reject) => {
        db.get(query, [userId], (err, row) => {
            if (err) reject(err);
            resolve(row !== undefined);
        });
    });
};

/**
 * Update or insert step count for a user
 * @param {number} userId - User ID
 * @param {number} steps - Step count
 * @param {string} date - Date in ISO format
 * @returns {Promise<void>}
 */
const updateSteps = async (userId, steps, date) => {
    const query = `
        INSERT INTO activities (user_id, steps, date)
        VALUES (?, ?, ?)
        ON CONFLICT(user_id, date) 
        DO UPDATE SET steps = ?, updated_at = CURRENT_TIMESTAMP;
    `;

    return new Promise((resolve, reject) => {
        db.run(query, [userId, steps, date, steps], (err) => {
            if (err) reject(err);
            resolve();
        });
    });
};

/**
 * Get user's ranking statistics
 * @param {number} userId - User ID
 * @returns {Promise<Object>} User's statistics
 */
const getUserStats = async (userId) => {
    const query = `
        SELECT 
            MAX(position) as best_position,
            AVG(daily_steps) as avg_daily_steps,
            MAX(daily_steps) as max_daily_steps
        FROM (
            SELECT 
                a.steps as daily_steps,
                ROW_NUMBER() OVER (ORDER BY a.steps DESC) as position
            FROM activities a
            WHERE a.user_id = ?
            AND a.date >= date('now', '-30 days')
        );
    `;

    return new Promise((resolve, reject) => {
        db.get(query, [userId], (err, row) => {
            if (err) reject(err);
            resolve(row);
        });
    });
};

/**
 * Get user's weekly trend
 * @param {number} userId - User ID
 * @returns {Promise<Array>} Weekly trend data
 */
const getWeeklyTrend = async (userId) => {
    const query = `
        SELECT 
            date,
            steps,
            AVG(steps) OVER (
                ORDER BY date 
                ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
            ) as moving_average
        FROM activities
        WHERE user_id = ?
        AND date >= date('now', '-30 days')
        ORDER BY date DESC;
    `;

    return new Promise((resolve, reject) => {
        db.all(query, [userId], (err, rows) => {
            if (err) reject(err);
            resolve(rows);
        });
    });
};

module.exports = {
    getTodayRankings,
    getUserPosition,
    userExists,
    updateSteps,
    getUserStats,
    getWeeklyTrend
}; 