const users = require("../data/users")

// get all users
function getUsers(req, res) {
    res.json(users)
}

// get user by name
function getUserByName(req, res) {

    const name = req.params.name

    const user = users.find(u => u.name === name)

    if (!user) {
        return res.send("User not found")
    }

    res.json(user)
}

module.exports = {
    getUsers,
    getUserByName
}