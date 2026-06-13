//import mongoose

const mongoose = require('mongoose')
const connectionString = process.env.DATABASE
mongoose.connect(connectionString).then(()=>{
    try {
        console.log('mongodb connected succesfully');
        
    } catch (error) {
        console.log(error);
        
    }
})