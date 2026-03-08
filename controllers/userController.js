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

//Add/Create user
function addUser(req, res) {
    const newUser = req.body
    users.push(newUser)
    res.send("User added successfully")
}

//Delete user
function deleteuser(req, res) {
    const name = req.params.name
    const index = users.findIndex(u => u.name === name)
    if (index === -1) {
        return res.send("User not found")
    }
    users.splice(index, 1)
    res.send("User deleted successfully")
}

// export all functions
module.exports = {
    getUsers,
    getUserByName,
    addUser,
    deleteuser
}