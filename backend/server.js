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

app.use(cors())
app.use(express.json())
app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes );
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