const User = require('../model/userModel')
const nodemailer = require('nodemailer')
require('dotenv').config()



const transporter = nodemailer.createTransport({
  service:"gmail",
  auth: {
    user:process.env.email,
    pass: process.env.PassKey,
  },
});

const generateOTP = () => Math.floor(100000 + Math.random() * 900000)

async function sendOtp(req,res){
try{
    const {email} = req.body
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).json({message:"Invalid mail id"})
    }

    const userOtp =generateOTP()
    user.userOtp =userOtp
    user.otpExpiresAt = Date.now() + 5 * 60 * 1000
    await user.save()

    await transporter.sendMail({
    from:process.env.email,
    to: email,
    subject: "OTP Verification",
    html: `<h2>Your OTP: ${userOtp}</h2><p>Valid for 5 minutes</p>`
  });
  return res.status(200).json({message:"OTP sent Successfully"})

}catch(err){
    return res.status(500).json({message:err.message})
}
}

module.exports={sendOtp}