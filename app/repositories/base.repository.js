const { logger, logPerformance } = require('../services/logger.service');

class BaseRepository {
    constructor(db, tableName) {
        this.db = db;
        this.tableName = tableName;
    }

    // Wrap database operations with performance logging
    async executeQuery(operation, query, params = []) {
        const start = Date.now();
        try {
            const result = await new Promise((resolve, reject) => {
                this.db[operation](query, params, function(err, result) {
                    if (err) reject(err);
                    resolve(result);
                });
            });

            const duration = Date.now() - start;
            logPerformance('database_query', duration, {
                operation,
                table: this.tableName,
                success: true
            });

            return result;
        } catch (error) {
            const duration = Date.now() - start;
            logPerformance('database_query', duration, {
                operation,
                table: this.tableName,
                success: false,
                error: error.message
            });
            throw error;
        }
    }

    // Common CRUD operations
    async findOne(conditions) {
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        const query = `SELECT * FROM ${this.tableName} WHERE ${whereClause} LIMIT 1`;
        return this.executeQuery('get', query, Object.values(conditions));
    }

    async findAll(conditions = {}, options = {}) {
        const { limit, offset, orderBy } = options;
        const whereConditions = Object.keys(conditions).length
            ? Object.keys(conditions).map(key => `${key} = ?`).join(' AND ')
            : '1=1';
        
        let query = `SELECT * FROM ${this.tableName} WHERE ${whereConditions}`;
        
        if (orderBy) {
            query += ` ORDER BY ${orderBy}`;
        }
        
        if (limit) {
            query += ` LIMIT ${limit}`;
            if (offset) {
                query += ` OFFSET ${offset}`;
            }
        }

        return this.executeQuery('all', query, Object.values(conditions));
    }

    async create(data) {
        const columns = Object.keys(data).join(', ');
        const placeholders = Object.keys(data).map(() => '?').join(', ');
        const query = `INSERT INTO ${this.tableName} (${columns}) VALUES (${placeholders})`;
        return this.executeQuery('run', query, Object.values(data));
    }

    async update(conditions, data) {
        const setClause = Object.keys(data)
            .map(key => `${key} = ?`)
            .join(', ');
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        const query = `UPDATE ${this.tableName} SET ${setClause} WHERE ${whereClause}`;
        return this.executeQuery('run', query, [...Object.values(data), ...Object.values(conditions)]);
    }

    async delete(conditions) {
        const whereClause = Object.keys(conditions)
            .map(key => `${key} = ?`)
            .join(' AND ');
        const query = `DELETE FROM ${this.tableName} WHERE ${whereClause}`;
        return this.executeQuery('run', query, Object.values(conditions));
    }

    async count(conditions = {}) {
        const whereConditions = Object.keys(conditions).length
            ? Object.keys(conditions).map(key => `${key} = ?`).join(' AND ')
            : '1=1';
        const query = `SELECT COUNT(*) as count FROM ${this.tableName} WHERE ${whereConditions}`;
        const result = await this.executeQuery('get', query, Object.values(conditions));
        return result.count;
    }
}

module.exports = BaseRepository; 