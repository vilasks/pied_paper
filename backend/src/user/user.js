const bcrypt = require('bcrypt')
const {prisma} = require("../db/prisma")

function buildUserObject(req,user){
    user.firstname = req.firstname
    user.lastname = req.lastname
    user.email = req.email
    user.username = req.username
}
const saltRounds = 10
exports.createUser = async function (req,res){
    try{
        if(!req.body.username || !req.body.password || !req.body.email){
            return res.status(400).json({msg: 'Invalid data'})
        }
        
        let checkDuplicate = await prisma.user.findFirst({
            where: {
                username: req.body.username,
                email: req.body.email
            },
            select: {
                id: true
            }
        })
        if(checkDuplicate){
            return res.status(400).json({msg: 'User alredy exist'})
        }
        let user = {}
        buildUserObject(req.body,user)
        let password = null;
        let salt = await bcrypt.genSalt(saltRounds)
        if(req.body.password){
            password = req.body.password + process.env.PEPPER
            password = await bcrypt.hash(password, salt)
        }
        user.password = password
        user.salt = salt
        let create = await prisma.user.create({
            data: user
        })
        return res.status(200).json({msg: 'User created Successfully'})
    }catch(err){
        return res.status(500).json({error: err.message || 'Something went wrong'})
    }
}
