const users = require('../models/user.server.model');
const isAuthenticated = function(req,res,next){
    let token=req.get('X-Authorization');

    console.log("Received token:", token);
    users.get_id_from_token(token,(err,id)=>{
        if (err||id=== null){
            
            return res.status(401).json({ error_message: 'Unauthorized' });
        }
        next();
    });
} 

module.exports ={
    isAuthenticated:isAuthenticated,
 }