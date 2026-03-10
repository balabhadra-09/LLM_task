const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];   
 
    if (!token) {
        return res.status(403).json({ success: false, message: "No token provided" });
    }
 
    const tokenWithoutBearer = token.startsWith('Bearer ') ? token.slice(7) : token;

    try {
 
        const decoded = jwt.verify(tokenWithoutBearer, process.env.JWT_SECRET_KEY);
 
        console.log('Decoded Token:', decoded);
         
        req.user = decoded; 
         
    
        next();
    } catch (error) {
       
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};
 
module.exports ={verifyToken}  ;



 