
import mysql from 'mysql2/promise';

export class ConnectionManager {
    constructor(config) {
        this.config = {
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'Products',
            ...config
        };
        this.connection = null;
    }

    async connect() {
        try {
            this.connection = await mysql.createConnection(this.config);
            console.log('DB connected');
        } catch (err) {
            console.error('DB connection failed:', err.message);
            throw err;
        }
    }

    async close() {
        if (this.connection) {
            await this.connection.end();
            console.log('DB connection closed');
            this.connection = null;
        }
    }
    async runQuery(sql, params = []) {
        if (!this.connection) throw new Error('Not connected. Call init() first.');
        const [rows] = await this.connection.execute(sql, params);
        return rows;
    }
}
