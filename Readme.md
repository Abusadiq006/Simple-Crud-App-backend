🛒 CRUD App with Express & MongoDB

A simple CRUD (Create, Read, Update, Delete) application built with Node.js, Express, and MongoDB.
This project demonstrates how to design RESTful APIs, connect to MongoDB Atlas, and manage products with basic endpoints.

🚀 Features

Create new products 📦

Get all products or a single product 🔍

Update existing products ✏️

Delete products 🗑️

MongoDB Atlas integration 🌍

Clean project structure with MVC pattern

🛠️ Tech Stack

Backend: Node.js, Express.js

Database: MongoDB Atlas (Mongoose ODM)

Testing API: Thunder Client / Postman

📂 Project Structure
crud-app/
│
├── controllers/
│   └── product.controller.js   # Handles CRUD logic
├── models/
│   └── product.model.js        # Product schema
├── routes/
│   └── productRoutes.js        # Product routes
├── index.js                    # App entry point
├── package.json
└── README.md

📌 API Endpoints
Method	Endpoint	Description
GET	/api/products	Get all products
GET	/api/products/:id	Get single product
POST	/api/products	Create a new product
PUT	/api/products/:id	Update a product
DELETE	/api/products/:id	Delete a product

❤️ Built By

Alhaji Abusadiq – the richest man in 2030 🚀