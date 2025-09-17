const Users = require("../model/AuthModel");
const argon2 = require("argon2");
const jwt = require("jsonwebtoken");

const JWTSECRET = process.env.JWT_TOKEN || "kaushalandbishnu";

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

        //hashing password with argon2 library
        const hashedPassword = await argon2.hash(password,{
            type: argon2.argon2id,
            memoryCost: 2 ** 16,
            timeCost: 5,
            parallelism: 1,
        });

        //create user
        user = new Users ({name, email, password:hashedPassword});
        await user.save();

        //JWT Token
        const token = jwt.sign({user: {id: user._id}}, JWTSECRET, {expiresIn: "24h"});

        res.status(201).json({message: "User Account created successfully!", token, user: {name: user.name, email: user.email}});
    } catch(err){
        res.status(500).json({error: err.message});
    }
};

//Login User
exports.loginUser = async(req, res) => {
    try{
        const {email, password} = req.body;

        const user = await Users.findOne({email});
        if(!user){
            return res.status(400).json({message: "Invalid credentials"});
        }

        const isMatch = argon2.verify(user.password, password);

        if(!isMatch){
            return res.status(400).json({message: "Invalid Credentials"});
        }

        const token = jwt.sign({user: {id: user._id}}, JWTSECRET, {expiresIn: "24h"});

        //success login
        res.json({
            message: "Login Successful",
            token,
            user: {name: user.name, email: user.email}
        });
    } catch(err) {
        res.status(500).json({message: "Internal server error", error: err.message});
    }

}