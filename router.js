

//import express
const express = require('express')
//import userController
const userController = require('./controllers/userController')
const bookingController = require('./controllers/bookingController')
const jwtMiddleware = require('./controllers/middleware/jwtMiddleware')
const multerMiddleware = require('./controllers/middleware/multerMiddleware')
const multerConfig = require('./controllers/middleware/multerMiddleware')
const complaintController = require('./controllers/complaintController')
const {askAI} = require('./controllers/aiController')
//create router - use class router in express library
const router = new express.Router()

//path to resolve register request
router.post('/user/register',userController.register)
//path to login request
router.post('/user/login',userController.login)

//path to booking
router.post('/user/booking',jwtMiddleware,bookingController.addbooking)

//path to get booking
router.get('/user/my-bookings',jwtMiddleware,bookingController.getbooking)

//path to get limit bbokings of user
router.get('/limit/my-bookings',jwtMiddleware,bookingController.getlimitbooking)

//path to delete booking
router.delete('/delete-booking/:id',jwtMiddleware,bookingController.deleteBooking)

//path to update profile
router.put('/update-profile',jwtMiddleware,multerConfig.single("profile"),userController.profileUpdate)
//path to complaint
router.post('/complaint',jwtMiddleware,complaintController.complaints)
//path for ai
router.post('/ask-ai',askAI)
//export router
module.exports = router
