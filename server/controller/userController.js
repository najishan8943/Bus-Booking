const user = require('../model/userModel')
const argon = require('argon2')

async function userDetails(req,res){
    try{
     req.body.password = await argon.hash(req.body.password)
     const details = await user.create(req.body)
     return res.status(200).json(details)      
    }catch(err){
    return res.status(500).json(err.message)
    }
}

async function getAllDatas(req,res){
    try{
        const d = await user.find()
        return res.status(200).json(d)
    }catch(err){
        return res.status(500).json(err.message)
    }
}

async function singleUserDatas(req,res){
    if (req.user.id !== req.params.userId) {
     return res.status(403).json({ message: "Access denied" })
  }
    try{
     const singledata = await user.findById(req.params.userId)
     return res.status(200).json(singledata)
    }catch(err){
        return res.status(500).json(err.message)
    }
}

async function singleUserUpdate(req,res){
    if (req.user.id !== req.params.userId) {
     return res.status(403).json({ message: "Access denied" })
  }
    try{
        if(req.body.password){
            req.body.password = await argon.hash(req.body.password)
        }
     const updatedata = await user.findByIdAndUpdate(req.params.userId,{$set:req.body},{new:true, runValidators:true})
     if(!updatedata)
        return res.status(404).json({message:"User data is not updated"})
     return res.status(200).json(updatedata)
    }catch(err){
     return res.status(500).json(err.message)
    }
}


async function deleteUser(req,res){
       if (req.user.id !== req.params.userId) {
     return res.status(403).json({ message: "Access denied" })
  }
    try{
     const del = await user.findByIdAndDelete(req.params.userId)
     if(!del)
        return res.status(404).json({message:"User not Found"})
     return res.status(200).json(del)
    }catch(err){
    return res.status(500).json(err.message)
    }
}




module.exports={userDetails,getAllDatas,singleUserDatas,singleUserUpdate,deleteUser}