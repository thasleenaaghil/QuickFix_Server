//logic to resolve register request

const users = require("./modal/userSchema");
const jwt = require('jsonwebtoken')

exports.register = async(req,res)=>{
  console.log('inside register controller');
  const {username,email,password}=req.body
  console.log(username,email,password);

  try {
    const existingUser = await users.findOne({mailId:email})
    if(existingUser){
        res.status(406).json('account already exist')
    }else{
        //object for the modal
        const newUser = new users({
            username,
            mailId:email,
            password,
            address:"",
            location:{
                latitude:0,
                longitude:0
            },
            profile:""
            
        })
        await newUser.save()
        res.status(200).json(newUser)
    }

  
  } catch (error) {
    console.log(error);
    
    res.status(401).json(error.message)
    
  }
  
}

exports.login=async(req,res)=>{
  console.log('inside login function');
  
  const{email,password}=req.body
  console.log(email,password);

  try{
    const existingUser =await users.findOne({mailId:email,password})
    if(existingUser){
      const token = jwt.sign({userId:existingUser._id},'secretkey')
    res.status(200).json({
      existingUser,
      token
    })
    }else{
      res.status(401).json('invalid email or password')
    }


  }catch(error){
           res.status(401).json(`request failed due to${error.message}`)
  }
  
}
//update profile
exports.profileUpdate=async(req,res)=>{
  const userId = req.payload
  const {username,password,mailId,address,profile}=req.body
  const location =JSON.parse (req.body.location)
  
  const profImg = req.file?req.file.filename:profile
  try {
    const existingUser =await users.findByIdAndUpdate({_id:userId},{username,mailId,password,location,address,profile:profImg},{new:true})
    console.log(existingUser);

    await existingUser.save()
    res.status(200).json(existingUser)
      
     } catch (error) {
    res.status(401).json(error.message)
  }
}