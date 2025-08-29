const express = require('express')
const mongoose = require('mongoose')
const productRoute = require("./routes/product.route.js")

const app = express()

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// Routes
app.use("/api/products", productRoute)

// Home route
app.get('/', (req, res) => {
    res.send('Hello from Alhaji Abusadiq – the richest man 🚀')
})

// MongoDB connection
mongoose.connect("mongodb+srv://abusadiq006:NHhf1C5J5jMZG8iQ@cluster0.k18920h.mongodb.net/crudAppDB?retryWrites=true&w=majority")
    .then(() => {
        console.log('MongoDB connected ✅')
        app.listen(3000, () => {
            console.log('Server running on http://localhost:3000')
            console.log('Built with ❤️ by Alhaji Abusadiq – the richest man in 2030 🚀')
        })
    })
    .catch((err) => {
        console.log("Connection failed ❌", err)
    })
