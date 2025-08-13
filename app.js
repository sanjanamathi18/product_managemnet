import { Server } from "./server.js";
import { DatabaseManager } from "./database_management.js";
import { ConnectionManager } from "./connection_manager.js";

const productionConfig = {
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'Products'
};
const connectionManager = new ConnectionManager(productionConfig);
const db_manager = new DatabaseManager("products", connectionManager);
await db_manager.init();

const serverInstance = new Server(db_manager);
const server = serverInstance.getApp();

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});