const jwt = require('jsonwebtoken')

const authMilddleware=(req,res,next)=>{
    console.log("inside auth middleware");
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1]
    // console.log(token);
    if(token){
        try{
            const jwtResponse=jwt.verify(token,process.env.jwtSecret)
            console.log(jwtResponse);
            req.payload=jwtResponse.userMail
            next()
            
        }catch(err){
           res.status(401).json("Invalid token")
        }
    
    }else{
        res.status(401).json("Authentiaction Failed")
    }
    
}
module.exports=authMilddleware