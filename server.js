import express from "express";

class Server {
    constructor(db_manager) { //dependency injection - testability
        this.server = express();
        this.db_manager = db_manager;
        this.setupMiddleware();
        this.setupRoutes();
    }

    setupMiddleware() {
        this.server.use(express.json());
    }

    setupRoutes() {
        this.server.get("/api/products", async (req, res) => {
            const searchName = req.query.name || "";
            if (searchName) {
                const products = await this.db_manager.getProductsByName(searchName);
                res.status(200).json(products);
                return;
            }
            const products = await this.db_manager.getAllProducts();
            res.status(200).json(products);
        });
        this.server.get("/api/products/:id", async (req, res) => {
            const product = await this.db_manager.getProduct(req.params.id);
            if (product) {
                res.status(200).json(product);
            } else {
                res.status(404).send("Product not found");
            }
        });
        this.server.post("/api/products", async (req, res) => {
            const { name, description, price, quantity, category } = req.body;
            const productId = await this.db_manager.createProduct(name, description, price, quantity, category);
            res.status(201).json({ id: productId });
        });
        this.server.put("/api/products/:id", async (req, res) => {
            const { name, description, price, quantity, category } = req.body;
            const affectedRows = await this.db_manager.updateProduct(req.params.id, name, description, price, quantity, category);
            if (affectedRows > 0) {
                res.status(200).json({ id: req.params.id });
            } else {
                res.status(404).send("Product not found");
            }
        });
        this.server.delete("/api/products/:id", async (req, res) => {
            const affectedRows = await this.db_manager.deleteProduct(req.params.id);
            if (affectedRows > 0) {
                res.status(204).send();
            } else {
                res.status(404).send("Product not found");
            }
        });
        this.server.delete("/api/products", async (req, res) => {
            await this.db_manager.clearDatabase();
            res.status(204).send();
        });

    }

    getApp() {
        return this.server;
    }
}

export { Server };