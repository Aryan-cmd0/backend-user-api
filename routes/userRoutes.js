const express = require("express")
const router = express.Router()

const { getUsers, getUserByName } = require("../controllers/userController")

router.get("/users", getUsers)

router.get("/users/:name", getUserByName)

module.exports = router