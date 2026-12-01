const User = require("../models/user")
const bcrypt=require("bcrypt")

const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        const hasespassword = await bcrypt.hash(password,10);

        if(!name || !email || !password || !age){
            return res.status(400).json({
                success: false,
                message: "all fields are required"
            })
        }

        const existinguser = await User.findOne({email})
        console.log(existinguser)
        if(existinguser){
            return res.status(409).json({
                success: false,
                message: "user already exists",
                data: email
            })
        }


        const data = new User({
            name,
            email,
            password:hasespassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}


const loginUser = async(req,res) => {
    try{
        const {email, password} = req.body;
        const validpassword = await bcrypt.compare(
            password,userpassword
        )

    const user = await User.findOne({email})
    if(!user){
        return res.status(400).json({
            success: false,
            message: "no user id found"
        })
    }
    if(!validpassword){
        return res.status(400).json({
            success: false,
            message: "password is wrong"
        })
    }

    res.status(200).json({
        success: true,
        message: "login success",
        user: {
            id: user._id,
            name: user.name,
            password: user.password,
            email: user.email,
            age: user.age
        }
    })
    } catch(error){
        if(error.message==="validationError"){
            return res.status(400).json({
                success:false,
                message:"Validation error"
            })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"Duplicate entry"
            })
        }

        res.status(500).json({
            success:false,
            message: error
        })
    }
}


module.exports = {registerUser, loginUser}