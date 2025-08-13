import { jest } from '@jest/globals';
import request from 'supertest';
import { Server } from '../server.js';


describe('Server', () => {
    let app;
    let db;

    beforeEach(() => {
        db = {
            getProductsByName: jest.fn(),
            getAllProducts: jest.fn(),
            getProduct: jest.fn(),
            createProduct: jest.fn(),
            updateProduct: jest.fn(),
            deleteProduct: jest.fn(),
            clearDatabase: jest.fn()
        };
        app = new Server(db).getApp();
    });

    describe('GET /api/products', () => {
        it('should return all products', async () => {
            const products = [{ id: 1, name: 'Product 1' }, { id: 2, name: 'Product 2' }];
            db.getAllProducts.mockResolvedValue(products);

            const response = await request(app).get('/api/products');

            expect(response.status).toBe(200);
            expect(response.body).toEqual(products);
        });
    });
    describe('GET /api/products?name=', () => {
        it('should return products matching the name', async () => {
            const products = [{ id: 1, name: 'Product 1' }, { id: 2, name: 'Product 2' }];
            db.getProductsByName.mockResolvedValue([products[0]]);

            const response = await request(app).get('/api/products?name=Product 1');
            expect(response.status).toBe(200);

            expect(response.body).toEqual([products[0]]);
        });
    });
    describe('GET /api/products/:id', () => {
        it('should return a product by id', async () => {
            const product = { id: 1, name: 'Product 1' };
            db.getProduct.mockResolvedValue(product);

            const response = await request(app).get('/api/products/1');
            expect(response.status).toBe(200);
            expect(response.body).toEqual(product);
        });
        it('should return 404 if product not found', async () => {
            db.getProduct.mockResolvedValue(null);

            const response = await request(app).get('/api/products/999');
            expect(response.status).toBe(404);
        });
    });
    describe('POST /api/products', () => {
        it('should create a new product', async () => {
            const newProduct = { name: 'Product 3', description: 'Description for Product 3', price: 30, quantity: 300, category: 'Category 3' };
            db.createProduct.mockResolvedValue(3);

            const response = await request(app).post('/api/products').send(newProduct);
            expect(response.status).toBe(201);
            expect(response.body).toEqual({ id: 3 });
        });
    });
    describe('PUT /api/products/:id', () => {
        it('should update a product', async () => {
            const updatedProduct = { name: 'Updated Product 3', description: 'Description for Product 3', price: 30, quantity: 300, category: 'Category 3' };
            db.updateProduct.mockResolvedValue(1);

            const response = await request(app).put('/api/products/1').send(updatedProduct);
            expect(response.status).toBe(200);
            expect(response.body).toEqual({ id: "1" });
        });
        it('should return 404 if product not found', async () => {
            const updatedProduct = { name: 'Updated Product 3', description: 'Description for Product 3', price: 30, quantity: 300, category: 'Category 3' };
            db.updateProduct.mockResolvedValue(0);

            const response = await request(app).put('/api/products/999').send(updatedProduct);
            expect(response.status).toBe(404);
        });
    });
    describe('DELETE /api/products/:id', () => {
        it('should delete a product', async () => {
            db.deleteProduct.mockResolvedValue(1);

            const response = await request(app).delete('/api/products/1');
            expect(response.status).toBe(204);
            expect(response.body).toEqual({});
        });
        it('should return 404 if product not found', async () => {
            db.deleteProduct.mockResolvedValue(0);

            const response = await request(app).delete('/api/products/999');
            expect(response.status).toBe(404);
        });
    });
    describe("DELETE /api/products", () => {
        it("should delete all products", async () => {
            db.clearDatabase.mockResolvedValue();

            const response = await request(app).delete("/api/products");
            expect(response.status).toBe(204);
            expect(response.body).toEqual({});
        });
    });
});