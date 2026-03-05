const router = require('express').Router()
const { busDatas, getDetails } = require('../controller/busController')
const multer  = require('multer')
const cloudinary = require('cloudinary').v2
const bus = require('../model/busModel')

cloudinary.config({
  cloud_name:process.env.CLOUD_NAME,
  api_key:process.env.API_KEY,
  api_secret:process.env.API_SECKEY
})

const storage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null, './Image')
    },
    filename:function(req,file,cb){
        cb(null,file.originalname)
    }
})

const upload = multer({ storage })

router.post('/busdatas',busDatas)
router.get('/getdatas',getDetails)

router.patch('/singleimage/:id', upload.single('image'), async(req,res)=>{
    try{
       const uploadimage = await cloudinary.uploader.upload(req.file.path)
       const savedimage = uploadimage.secure_url

    await bus.findByIdAndUpdate(
     req.params.id,
   { image: savedimage },
   { new:true }
 )
 
      res.status(200).json("success")
    }
    catch(err){
      res.status(500).json(err.message)
    }
})

module.exports = router

