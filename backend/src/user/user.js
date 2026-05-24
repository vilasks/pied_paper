const bcrypt = require('bcrypt')
const pool = require("../db/pg")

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
        
        const checkDuplicateResult = await pool.query(
            'SELECT id FROM users WHERE username = $1 OR email = $2 LIMIT 1',
            [req.body.username, req.body.email]
        );
        if (checkDuplicateResult.rows.length > 0) {
            return res.status(400).json({ msg: 'User already exist' });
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
        const insertResult = await pool.query(
            `INSERT INTO users (id, firstname, lastname, email, username, password, salt)
             VALUES (DEFAULT ,$1, $2, $3, $4, $5, $6) RETURNING id`,
            [user.firstname, user.lastname, user.email, user.username, user.password, user.salt]
        );
        return res.status(200).json({ msg: 'User created Successfully' });
    }catch(err){
        return res.status(500).json({error: err.message || 'Something went wrong'})
    }
}
