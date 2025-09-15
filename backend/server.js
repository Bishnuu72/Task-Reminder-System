// Import the express module
const express = require('express');
const app = express();
const port = 3000;
const authRoutes = require("./routes/AuthRoutes");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

//Connect db
connectDB();


//Middleware to parse json
app.use(express.json());

//Routes
app.use("/api/auth", authRoutes);
// app.use("/api/task", taskRoutes);


// Start the server and listen on the specified port
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
