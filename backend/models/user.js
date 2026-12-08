const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:[3,"Name should be min 3 char"]
    },
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minLength:[8,"Password must have minimum 8 char"]
    },
    age:{
        type:Number,
        required:true,
        min:[18,"Age must be greater than 18"]
    },
    role:{
        type:String,
        default:"user"

    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})

module.exports = mongoose.model("User", userSchema);