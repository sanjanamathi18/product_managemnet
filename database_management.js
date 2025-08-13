

export class DatabaseManager {
    constructor(tableName, connectionManager) {
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(tableName)) {
            throw new Error('Invalid table name');
        }
        this.table = tableName;
        this.connectionManager = connectionManager;
    }

    async init() {
        await this.connectionManager.connect();
        await this.createUserTable();
    }

    async createUserTable() {
        const sql = `
      CREATE TABLE IF NOT EXISTS \`${this.table}\` (
        id INT NOT NULL AUTO_INCREMENT,
        name VARCHAR(255) NOT NULL,
        description VARCHAR(255) NOT NULL,
        price INT NOT NULL,
        quantity INT NOT NULL,
        category VARCHAR(255) NOT NULL,
        PRIMARY KEY (id)
      );
    `;
        await this.connectionManager.runQuery(sql);
    }

    async createProduct(name, description, price, quantity, category) {
        const sql = `INSERT INTO \`${this.table}\` (name, description, price, quantity, category) VALUES (?, ?, ?, ?, ?)`;
        const result = await this.connectionManager.runQuery(sql, [name, description, price, quantity, category]);
        return result.insertId;
    }

    async getAllProducts() {
        return await this.connectionManager.runQuery(`SELECT * FROM \`${this.table}\``);
    }

    async updateProduct(id, name, description, price, quantity, category) {
        const sql = `UPDATE \`${this.table}\` SET name = ?, description = ?, price = ?, quantity = ?, category = ? WHERE id = ?`;
        const result = await this.connectionManager.runQuery(sql, [name, description, price, quantity, category, id]);
        return result.affectedRows;
    }

    async deleteProduct(id) {
        const result = await this.connectionManager.runQuery(`DELETE FROM \`${this.table}\` WHERE id = ?`, [id]);
        return result.affectedRows;
    }

    async getProduct(id) {
        const sql = `SELECT * FROM \`${this.table}\` WHERE id = ?`;
        const rows = await this.connectionManager.runQuery(sql, [id]);
        return rows[0];
    }

    async getProductsByName(name) {
        const sql = `SELECT * FROM \`${this.table}\` WHERE name = ?`;
        const rows = await this.connectionManager.runQuery(sql, [name]);
        return rows;
    }

    async closeConnection() {
        await this.connectionManager.close();
    }
    destroy() {
        this.closeConnection();
        this.connectionManager = null;
    }

    async clearDatabase() {
        const sql = `TRUNCATE TABLE \`${this.table}\``;
        await this.connectionManager.runQuery(sql);
    }
}
