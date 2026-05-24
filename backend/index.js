const express = require("express")
const app = express()
const security = require("./src/router/security")
const user = require("./src/router/user")
const sessions = require('./src/security/verifysession')
app.use(express.json())
app.use("/security", security)
app.use("/user", sessions.verify, user)

app.listen(process.env.PORT,(err) => {
    if(err){
        console.error(err || 'Failed to start server on port ' + process.env.PORT)
    }else{
        console.log("Start listening on port " + process.env.PORT)
    }
})
