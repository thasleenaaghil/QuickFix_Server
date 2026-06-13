//only file that runs in the backend.

//import dotenv file
require('dotenv').config() //environment variable added to the process.env file.

//import express
const express = require('express')

//import cors
const cors = require('cors')
const router = require('./router')
//import mongodb
require('./db/connection')

//create server
const QuickFixServer = express()

//use cors to connect with frontend
QuickFixServer.use(cors())

//json - middleware - to convert json format

QuickFixServer.use(express.json())

//use router
QuickFixServer.use(router)
//use uploads
QuickFixServer.use('/uploads',express.static('./uploads'))
//ai

//create the port

const PORT = 3000 || process.env.PORT

//run the server
QuickFixServer.listen(PORT,()=>{
    console.log(`QickFix server running successfully at port number : ${PORT}`);
    
})
//get request
QuickFixServer.get('/',(req,res)=>{
    res.send('get request received')
})

