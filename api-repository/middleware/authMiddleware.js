const jwt = require("jsonwebtoken");

module.exports = function(req,res,next){

const token = req.headers.authorization;

if(!token){

    return res.status(401).json({
    message:"Unauthorized"
    });
    
}try{
    const decoded = jwt.verify(token,"secretkey");
    req.user = decoded;
    next();

    }catch{

    return res.status(401).json({
        message:"Invalid token"
        });
    }
}