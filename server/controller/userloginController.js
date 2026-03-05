const user = require('../model/userModel')
const jwt = require('jsonwebtoken')
const argon = require('argon2')
require('dotenv').config()

async function userLogin(req,res){
    try{
     const {email,password}=req.body;
     const findData=await user.findOne({email})
     if(!findData){
        return res.status(400).json({message:"Email is not found"})
     }
     const isMatch = await argon.verify(findData.password,password)
     if(!isMatch){
        return res.status(400).json({message:"Password is incorrect"})
     }

     const loginTok = jwt.sign({id:findData._id},process.env.SecKey,{expiresIn:"1d"})
     return res.status(200).json({message:"Login successfull" ,token:loginTok,userId:findData._id})
    }catch(err){
     return res.status(500).json(err.message)
    }

}
module.exports={userLogin}