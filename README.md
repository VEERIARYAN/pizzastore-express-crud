# Node.js + Express Pizza Store CRUD Application

This is a REST API built with Node.js and Express. It performs Create, Read, Update, and Delete (CRUD) operations on an in-memory list of **pizzas**.

## Requirements

To run this project, you need:
- [Node.js](https://nodejs.org/) installed
- **npm** (Node Package Manager)
- Optional: An API Client like [Postman](https://www.postman.com/downloads/) or Thunder Client to test endpoints that require a JSON body.

## Project Setup

1. **Open a terminal** and navigate to this folder:
   ```bash
   cd path/to/crud_pizzastore_express
   ```
2. **Install the dependencies**:
   ```bash
   npm install
   ```

## Running the Application

To start the server, run:
```bash
node index.js
```

You should see:
```text
Server is running on http://localhost:6009
```

## API Endpoints (Base URL: `http://localhost:6009/products`)

This application expects a **JSON body** instead of taking data through URL query parameters. Make sure your API client (like Postman) is sending data as `raw` JSON with the header `Content-Type: application/json`.

### 1. Get All Pizzas
- **URL**: `/products`
- **Method**: `GET`
- **Description**: Returns a JSON array of all pizzas.

### 2. Get Pizza by ID
- **URL**: `/products/:id`
- **Method**: `GET`
- **Description**: Returns a specific pizza matching the provided ID.
- **Example**: `http://localhost:6009/products/1`

### 3. Add a New Pizza
- **URL**: `/products`
- **Method**: `POST`
- **Description**: Adds a new pizza. The `id` will be auto-generated.
- **Body Requirement**: JSON
  ```json
  {
      "cost": 500,
      "size": 5,
      "type": "pepperoni"
  }
  ```

### 4. Update an Existing Pizza
- **URL**: `/products/:id`
- **Method**: `PUT`
- **Description**: Updates the details of an existing pizza (cost, size, type).
- **Body Requirement**: JSON (You can send 1 or more fields)
  ```json
  {
      "cost": 450,
      "type": "veg_supreme"
  }
  ```

### 5. Delete a Pizza
- **URL**: `/products/:id`
- **Method**: `DELETE`
- **Description**: Removes the pizza matching the provided ID.

## Notes
- State is NOT saved to a database. The pizza data is kept in memory. Restarting the server resets the data to the hardcoded starting list inside `routes/products.js`.
