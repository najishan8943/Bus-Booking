const mongoose = require('mongoose')

const busModel = new mongoose.Schema({
    busName: {type: String,required: true},
    route: { type: String,required: true,trim: true },
    driverName: {type: String,required: true, trim: true },
    seats: { type: Number, required: true,min: 1},
    departureTime: { type: String,required: true},
    arrivalTime: {type: String,  required: true},
    fare: { type: Number,  required: true,min: 0},
    image:{type:String}

})
module.exports=mongoose.model("bussampledata",busModel)