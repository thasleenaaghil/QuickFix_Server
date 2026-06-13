const multer = require('multer')

//create storage space in server
const storage = multer.diskStorage({
    destination:(req,file,callback)=>{
        callback(null,'./uploads')//where the file should be stores
    },
    filename:(req,file,callback)=>{
       const filename = `image-${Date.now()}-${file.originalname}`
       callback(null,filename)
    }
})

//providing the file filter
const fileFilter =(re,file,callback)=>{
       if(file.mimetype=='image/png' || file.mimetype=="image/jpg" || file.mimetype=='image/jpeg'){
        callback(null,true)
       }else{
        callback(null,false)
        return( callback(new Error('only png,jpg,jpeg files are accepted')))
       }
}

//call multer
const multerConfig = multer({
    storage,
    fileFilter
})

module.exports = multerConfig