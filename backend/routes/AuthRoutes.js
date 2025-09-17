// routes/users.js
const express = require('express');
const router = express.Router();
const {sayHello, registerUser, loginUser} = require("../controller/AuthController");
const { addTask, updateTask, deleteTask, fetchAllTasks } = require('../controller/TaskController');
const fetchUser = require("../middleware/FetchUser");

router.get("/", sayHello);

//Register
router.post("/register", registerUser);

//Login Route
router.post("/login", loginUser);

router.post("/add",fetchUser, addTask);

router.put("/update/:id",fetchUser, updateTask);

router.delete("/delete/:id",fetchUser, deleteTask);

router.get("/fetchall",fetchUser, fetchAllTasks);

module.exports = router;