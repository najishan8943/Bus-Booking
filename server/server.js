const express = require ('express')
const app= express()
const dotenv = require('dotenv')
dotenv.config()
const mongoose = require('mongoose')
const cors = require('cors')
const userRouter = require('./Router/userRouter')
const userLogin = require('./Router/userLogin')
const busRouter = require('./Router/busRouter')


mongoose.connect(process.env.mongoURL).then(()=>{
    console.log("database is connected successfully");    
}).catch((err)=>{
    console.log(err.message);  
})


app.use(express.json())
app.use(cors())
app.use('/api',userRouter)
app.use('/login',userLogin)
app.use('/bus',busRouter)
app.listen(3000,()=>{
    console.log("port is connected");    
})




