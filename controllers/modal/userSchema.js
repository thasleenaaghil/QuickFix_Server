//model for user

const mongoose = require('mongoose')

//schema
const userSchema = mongoose.Schema({
    username:{
        require:true,
        type:String
    },
    mailId:{
        require:true,
        type:String
    },
    password:{
        require:true,
        type:String
    },
    address:{
        
        type:String
    },
    location:{

      latitude:{
        type:Number
      },
      longitude:{
        type:Number
      }
        
       
    },
    profile:{
        type:String
    }
})



const users = mongoose.model('users',userSchema)

module.exports= users