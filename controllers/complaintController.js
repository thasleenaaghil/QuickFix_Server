

const complaints = require('./modal/complaintSchema')


exports.complaints  = async(req,res)=>{
    const {title,issue}=req.body
     console.log(title,issue);
     const userId = req.payload

     try {
        const newComplaint = new complaints ({
            title,
            issue,
            userId
        })
        await newComplaint.save()
        res.status(200).json(newComplaint)
     } catch (error) {
        res.status(401).json(error.message)
     }
    
}