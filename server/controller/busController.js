const bus = require('../model/busModel')


async function busDatas(req,res){
  try{
    const details = await bus.insertMany(req.body)
    return res.status(200).json(details)
  }catch(err){
    return res.status(500).json(err.message)
  }
}

async function getDetails(req,res){
  try{
    const d = await bus.find()
    return res.status(200).json(d)
  }catch(err){
    return res.status(500).json(err.message)
  }
}
module.exports={busDatas,getDetails}