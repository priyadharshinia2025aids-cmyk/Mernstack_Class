const express=require("express")
const cors =require("cors")
const app = express()

const connectDB = require("./config/db")
const dotenv = require("dotenv")
dotenv.config()
connectDB()
const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes");
const {errormiddleware}=require("./middleware/errorhandlingmiddleware")
const limiter=require("./middleware/ratelimitmiddleware")

app.use(limiter)
app.use(cors())
app.use(express.json())
app.use("/api/auth",limiter, authRoutes );
app.use("/api/users", limiter,userRoutes);

app.use(errormiddleware)




app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"OK SUCCESS"
    })
})
app.listen(500,()=>{
    console.log("Server is running in the port:500")
    console.log("Success")    

})