const Users = require("../model/AuthModel");
const bcrypt = require("bcryptjs");

//Controller Function
exports.sayHello = (req, res) => {
    res.send("Hello World!, This is Bishnu Kumar Yadav");
}


//Register User
exports.registerUser = async(req, res) => {
    try{
        const {name, email, password} = req.body;

        //checking if user already exists
        let user = await Users.findOne({email});
        if(user) return res.status(400).json({message: "User already associated with this email"});

        //hashing password
        const salt 

        //create user
        user = new Users ({name, email, password});
        await user.save();

        res.status(201).json({message: "User Account created successfully!", user: {name: user.name, email: user.email}});
    } catch(err){
        res.status(500).json({error: err.message});
    }
};

//Login User
exports.loginUser = async(req, res) => {
    try{
        const {email, password} = req.body;

        const user = await Users.findOne({email});
        if(!user || user.password !== password) {
            return res.status(400).json({message: "Invalid credentials"});
        }

        res.json({
            message: "Login Successful",
            user: {name: user.name, email: user.email}
        });
    } catch(err) {
        res.status(500).json({error: err.message});
    }

}