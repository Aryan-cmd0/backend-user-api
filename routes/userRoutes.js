const express = require("express")
const router = express.Router()

const { getUsers, getUserByName, addUser, deleteuser } = require("../controllers/userController")

router.get("/users", getUsers)

router.post("/users", addUser)

router.get("/users/:name", getUserByName)

router.delete("/api/delete/users/:name", deleteuser)

module.exports = router