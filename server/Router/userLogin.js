const { userLogin } = require('../controller/userloginController')

const router = require('express').Router()
router.post('/userlogin',userLogin)

module.exports=router