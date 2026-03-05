const User = require('../model/userModel')
const jwt = require('jsonwebtoken')
const argon = require('argon2')
require('dotenv').config()

async function resetPassword(req,res){
  try{
      const { token, password} = req.body

      if(!token || !password){
        return res.status(400).json({message:"Token and Password is required"})
      }

      const decoded = jwt.verify(token,process.env.SecKey)
      const user = await User.findById(decoded.id)
      if(!user){
        return res.status(404).json({message:"User is no valid"})
      }

      user.password = await argon.hash(password)
      await user.save()  
      return res.status(200).json({message:"Password updated successfully"})
    }catch(err){
      return res.status(500).json({message:"Inavalid or expired"})
 }
}
module.exports={ resetPassword }