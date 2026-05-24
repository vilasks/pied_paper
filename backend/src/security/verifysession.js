const jwt = require("jsonwebtoken")

exports.verify = async function(req,res,next) {
    try{
        let accesstoken = req.headers['accesstoken']
        if(!accesstoken){
            return res.status(440).json({msg: 'Unauthorized access'})
        }
        let user = jwt.verify(accesstoken, process.env.SECRETKEY)
        req.session = {...req.session,...user}
        next()
    }catch(err){
        return res.status(440).json({msg: err.message || 'Unauthorized access'})
    }
}