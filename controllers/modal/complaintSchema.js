const mongoose = require("mongoose")


//complaint schema
const complaintSchema = mongoose.Schema({
    title:{
        require:true,
        type:String
    },
    issue:{
        require:true,
        type:String
    }
})

const complaints = mongoose.model('complaints',complaintSchema)

module.exports = complaints