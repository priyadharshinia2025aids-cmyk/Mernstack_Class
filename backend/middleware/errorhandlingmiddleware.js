const errormiddleware=(err,req,res,next)=>{
    const statuscode=err.statusCode || 500
    res.status(500).json({
        success:false,
        message:err.message || "internal server error"
    })
}
module.exports={errormiddleware}