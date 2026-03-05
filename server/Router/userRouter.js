const { userDetails, singleUserDatas, singleUserUpdate, getAllDatas, deleteUser } = require('../controller/userController')
const { sendOtp } = require('../controller/userOtpController')
const { verifyOtp } = require('../controller/userOtpverifyController')
const { resetPassword } = require('../controller/userResetController')
const { verifyToken } = require('../Middleware/verify')

const router = require('express').Router()

router.post('/users', userDetails)         
router.post('/useremail', sendOtp)
router.post('/verifyotp', verifyOtp)
router.post('/reset', resetPassword)

router.get('/verify-token', verifyToken)

router.get('/users', verifyToken, getAllDatas)
router.get('/users/:userId', verifyToken, singleUserDatas)
router.put('/users/:userId', verifyToken, singleUserUpdate)
router.delete('/users/:userId', verifyToken, deleteUser)


module.exports=router