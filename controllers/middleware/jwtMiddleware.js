const jwt = require('jsonwebtoken')

const jwtMiddleware =(req,res,next)=>{
    console.log('inside jwt middleware');
    const token = req.headers['authorization'].split(' ')[1]
    console.log(token);
    
    try {
        const jwtResponse = jwt.verify(token,'secretkey')
        console.log(jwtResponse);
        req.payload  = jwtResponse.userId
        next()
        
    } catch (error) {
        console.log(`authorization failed due to ${error}`);
        
    }
}

module.exports = jwtMiddleware