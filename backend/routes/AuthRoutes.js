    // routes/users.js
    const express = require('express');
    const router = express.Router();
    const {sayHello, registerUser, loginUser} = require("../controller/AuthController");

    router.get("/", sayHello);

    //Register
    router.post("/register", registerUser);

    //Login Route
    router.post("/login", loginUser);

    module.exports = router;