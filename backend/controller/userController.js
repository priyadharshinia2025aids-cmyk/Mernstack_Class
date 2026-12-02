
const User = require("../models/user");
const bcrypt = require("bcrypt");
const JWT = require("jsonwebtoken")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const hashedpassword = await bcrypt.hash(password, 10);

        const existinguser = await User.findOne({ email });

        if (existinguser) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
                data: email
            });
        }

       
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });

        
        await data.save();

        return res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: {
                id: data._id,
                name: data.name,
                email: data.email,
                age: data.age
            }
        });

    } catch (error) {
        console.log("Registration Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "No user found"
            });
        }

        
        const validpassword = await bcrypt.compare(
            password,
            user.password
        );

        if (!validpassword) {
            return res.status(400).json({
                success: false,
                message: "Password is wrong"
            });
        }
        const token = JWT.sign(
        {
          id: user._id,
          role: "user"
        },
        process.env.JWT_SECRET,
        {
        expiresIn: process.env.JWT_EXPIRES || "1d"
        }
        );
        console.log(token)

       
        return res.status(200).json({
            success: true,
            message: "Login success",
            token:token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
        console.log("Login Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getusers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            message: "Data fetched successfully",
            data: users
        });

    } catch (error) {
        console.log("Get Users Error:", error.message);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { registerUser, loginUser ,getusers};
