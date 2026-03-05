const mongoose = require('mongoose')

const dataModel = new mongoose.Schema({
    name:{type:String,required:true,minlength:3},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true, minlength: 6, match: /^(?=.*[A-Z])(?=.*\d).{6,}$/},
    mobile:{type:String,required: true, match: /^[0-9]{10}$/},
    userOtp:{type:Number},
    otpExpiresAt:{type:Date}

})
module.exports= mongoose.model("usersampledata",dataModel)