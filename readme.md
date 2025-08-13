### Project: REST API Server for Product Management
    This project is a REST API server built with Node.js and Express, integrated with a MySQL database. The application is designed to manage a list of products. The main focus is to demonstrate skills in building a REST API, managing a database, and performing automated testing.

## Table of Contents
# Prerequisites

# Installation

# Configuration

# Running the Application

# Running Tests

# Running Postman Collection with Newman

# API Endpoints

# Project Structure

## Prerequisites
    Before you begin, ensure you have the following installed on your machine:

* Node.js (v16 or higher is recommended)

* MySQL

    You also need a MySQL database instance running. The default configuration assumes a database named `Products` and a user `root` with the password `root`.

## Installation
    Unzip the project files.

    Navigate to the project directory in your terminal.

    Install the required Node.js packages by running the following command:

    ```
    npm install

    ```

## Configuration
    
    The database connection details are located in `app.js` and `connection_manager.js`. You may need to update the `productionConfig` object in `app.js` to match your MySQL database credentials.
    ```
    const productionConfig = {
        host: 'localhost',
        user: 'root',
        password: 'root',
        database: 'Products'
    };
    ```
## Running the Application
    To start the server, run the following command from the project root:
    ```
    node app.js

    ```

    The server will start on `http://localhost:3000`. You should see a message in the console confirming that the database is connected and the server is running.

## Running Tests
    This project includes a suite of automated tests. Tests are run using the jest and supertest frameworks.
    
    The server.test.js file contains tests for the API endpoints, ensuring they handle requests and responses correctly.

    Running Postman Collection with Newman
    
    The provided Postman collection Products.postman_collection.json contains a suite of API tests. You can automate these tests using Newman, the command-line collection runner for Postman.

## Install Newman globally:

    npm install -g newman

    Run the Postman collection using Newman:
    
    ```
        npx newman run tests/Products.postman_collection.json

    ```
    This will execute all requests and tests defined in the Postman collection and print a detailed report to the console.

## API Endpoints
The server exposes the following REST API endpoints for product management:

HTTP Method | Endpoint | Description
|---|---|---|
| `GET` | `/api/products` | Retrieves a list of all products. Supports a query parameter ?name=productName to search for products by name. |
| `GET` | `//api/products/:id` | Retrieves a single product by its ID. |
| `POST` | `/api/products` | Creates a new product. |
| `PUT` | `/api/products/:id` | Updates an existing product by its ID. |
| `DELETE` | `/api/products/:id` | Deletes a product by its ID. |
| `DELETE` | `/api/products` | Deletes all products from the database. |

A Postman collection named Products.postman_collection.json is also provided to help you manually test the API endpoints.

## Project Structure
* app.js: The main entry point of the application. It initializes the database connection, the database manager, and the server.

* server.js: Defines the Express server and its API routes for product management. It uses dependency injection to interact with the database manager.

* database_management.js: Contains the DatabaseManager class, which handles all direct database operations (CRUD) for products.

* connection_manager.js: Contains the ConnectionManager class, which manages the connection to the MySQL database.

* server.test.js: The test file for the project's API endpoints.

* Products.postman_collection.json: A Postman collection for manual and automated testing of the API.