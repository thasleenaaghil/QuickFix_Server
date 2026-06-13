const bookings = require('./modal/bookingSchema')


exports.addbooking=async(req,res)=>{
    console.log('inside booking request');
    console.log(req.payload);
    const userId = req.payload

    const{phoneNo,location,service}=req.body
    console.log(phoneNo,location,service);
    try {
        const newBooking = new bookings({
            phoneNo,
            location,
            service,
            userId
        })

    await newBooking.save()
    res.status(200).json(newBooking)
    } catch (error) {
        res.status(401).json(error.message)
    }
}

exports.getbooking =async(req,res)=>{
    console.log('inside get user bookings');
    
    const userId  = req.payload
    console.log(userId);
    
       
    

    try {
        const getUserBooking = await bookings.find({userId})
        res.status(200).json(getUserBooking)
        
    } catch (error) {
        res.status(401).json(error.message)
    }
    
    
}

//to git limit one
exports.getlimitbooking = async(req,res)=>{
    const userId = req.payload
    console.log(userId);

    try {
        const getlimitBooking = await bookings.find({userId}).limit(2)
        res.status(200).json(getlimitBooking)
    } catch (error) {
        res.status(401).json(error.message)
    }
    
}

//to delete a booking
exports.deleteBooking= async(req,res)=>{
       const {id} = req.params
       


       try {
        const deleteBooking = await bookings.findByIdAndDelete({_id:id})
        res.status(200).json(deleteBooking)

       } catch (error) {
        res.status(401).json(error.message)
       }
       
}