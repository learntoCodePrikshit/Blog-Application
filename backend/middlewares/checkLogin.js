const jwt = require('jsonwebtoken');

function checkLogin(req, res, next) {       
    let header = req.headers.authorization;
            
        try{
            if (!header) {
                return res.status(401).send('Unauthorized: No header provided');
            }
            let token = header.split(" ")[1];
    
            if (!token) {
                return res.status(401).send('Unauthorized: No token provided');
            }
    
            // console.log(token);
            let {id}=jwt.verify(token, 'thisisyoursecretkey')
           
            req.userId = id;


            next()
        }
        catch(error){
            return res.status(401).send('Unauthorized: Invalid token');
        }
        
}
module.exports=checkLogin;