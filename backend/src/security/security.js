const pool = require("../db/pg")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const uuidV4 = require("uuid").v4
exports.login = async function(req,res) {
    try{
        if((!req.body.username && !req.body.email) || !req.body.password){
            return res.status(400).json({msg: 'Invalid Data'})
        }
        let userResult = await pool.query(
            'SELECT * FROM users WHERE username = $1 OR email = $2 LIMIT 1',
            [req.body.username, req.body.email]
        );
        let user = userResult.rows[0];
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
        await pool.query(
            `INSERT INTO sessions (id, accesstoken, refreshtoken, "userId", status, "createdAt")
             VALUES ($1, $2, $3, $4, $5, NOW())`,
            [session.id, session.accesstoken, session.refreshtoken, session.userId, session.status]
        );
        return res.status(200).json({accesstoken,refreshtoken})
    }catch(err){
        return res.status(500).json({msg: err.message || 'Something went wrong'})
    }
}