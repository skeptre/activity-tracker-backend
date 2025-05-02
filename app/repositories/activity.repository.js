const BaseRepository = require('./base.repository');
const db = require('../../database');

class ActivityRepository extends BaseRepository {
    constructor() {
        super(db, 'activities');
    }

    async getTodayRankings(page = 1, pageSize = 20) {
        const offset = (page - 1) * pageSize;
        const query = `
            WITH RankedUsers AS (
                SELECT 
                    u.user_id as id,
                    u.first_name || ' ' || u.last_name as name,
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

        const [rankings, totalCount] = await Promise.all([
            this.executeQuery('all', query, [pageSize, offset]),
            this.executeQuery('get', countQuery)
        ]);

        return {
            rankings,
            pagination: {
                currentPage: page,
                pageSize,
                totalPages: Math.ceil(totalCount.total / pageSize),
                totalItems: totalCount.total
            }
        };
    }

    async getUserPosition(userId) {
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

        return this.executeQuery('get', query, [userId]);
    }

    async upsertSteps(userId, steps, date) {
        const query = `
            INSERT INTO activities (user_id, steps, date)
            VALUES (?, ?, ?)
            ON CONFLICT(user_id, date) 
            DO UPDATE SET 
                steps = ?,
                updated_at = CURRENT_TIMESTAMP;
        `;

        return this.executeQuery('run', query, [userId, steps, date, steps]);
    }

    async getUserStats(userId) {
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

        return this.executeQuery('get', query, [userId]);
    }

    async getWeeklyTrend(userId) {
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

        return this.executeQuery('all', query, [userId]);
    }
}

module.exports = new ActivityRepository(); 