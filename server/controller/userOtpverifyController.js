const User = require('../model/userModel')
const jwt = require('jsonwebtoken')
require('dotenv').config()

async function verifyOtp(req,res){
    try{
   const { email,  userOtp } = req.body
   const user = await User.findOne({email})
   if(!user)
    return res.status(404).json({ message:"UserId is invalid"})

   if(user.userOtp !== Number(userOtp))
    return res.status(400).json({ message:"Invalid OTP"})

   if(user.otpExpiresAt < Date.now())
    return res.status(400).json({ message:"OTP expired"})

   user.userOtp=null
   user.otpExpiresAt=null
   await user.save()

   const resetToken = jwt.sign({ id:user._id, purpose:"reset" },process.env.SecKey,{expiresIn:"10m"})
   return res.status(200).json({ message:"OTP Verified" ,resetToken})
    
    }catch(err){
        return res.status(500).json({message:err.message})
    }
}
module.exports={verifyOtp}