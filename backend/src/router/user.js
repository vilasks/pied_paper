const app = require("express").Router()
const User = require("../user/user")

app.post("/create", User.createUser)

module.exports = app