
const mongoose = require("mongoose")

const bookingSchema =new mongoose.Schema({
    userId:{
        require:true,
        type:String
    },
    phoneNo:{
        require:true,
        type:String
    },
    service:{
         require:true,
         type:String
    },
    location:{
        latitude:{
            require:true,
            type:Number
        },
        longitude:{
            require:true,
            type:Number
        }
    },
    Date:{
        require:true,
        type:Date,
        default:Date.now
    }
})






const bookings = mongoose.model("bookings",bookingSchema)
module.exports = bookings
