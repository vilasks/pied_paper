const {prisma} = require("../db/prisma")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const uuidV4 = require("uuid").v4
exports.login = async function(req,res) {
    try{
        if((!req.body.username && !req.body.email) || !req.body.password){
            return res.status(400).json({msg: 'Invalid Data'})
        }
        let user = await prisma.user.findFirst({
            where: {
                OR: [
                    {username: req.body.username},
                    {email: req.body.email}
                ]
            }
        })
        if(!user){
            return res.status(400).json({msg: 'Invalid Credentials'})
        }
        let password = req.body.password + process.env.PEPPER
        let validatePassword = await bcrypt.compare(password, user.password)
        if(!validatePassword){
            return res.status(400).json({msg: 'Invalid Credentials'})
        }
        let session = {
            id: uuidV4()
        }
        let accesstoken = jwt.sign({
            data: {
                id: user.id
            },
        }, process.env.SECRETKEY, {expiresIn: '5m'})
        session.accesstoken = accesstoken
        let refreshtoken = jwt.sign({
            data: {
                accesstoken: accesstoken,
                id: session.id
            },
        }, process.env.SECRETKEY, {expiresIn: '1h'})
        session.refreshtoken = refreshtoken
        session.userId = user.id
        session.status = "A"
        await prisma.session.create({data: session});
        return res.status(200).json({accesstoken,refreshtoken})
    }catch(err){
        return res.status(500).json({msg: err.message || 'Something went wrong'})
    }
}