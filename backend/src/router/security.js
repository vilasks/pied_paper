const app = require("express").Router()
const security = require("../security/security")
app.post("/login", security.login)
module.exports = app