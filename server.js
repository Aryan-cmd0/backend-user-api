const express = require('express');
const users = require('./data/users');
const app = express();

app.get('/',(req,res)=>{
    res.send('Hello World');
})

app.get('/users',(req,res)=>{
    res.send(users);
})

app.get("/users/:name",(req,res)=>{
    const name =  req.params.name;
    const user= users.find(u=>u.name===name);
    if(!user){
        return res.send('User not found');
    }
    res.json(user);
})

app.listen(3000,()=>{
    console.log('Server is running on port http://localhost:3000');
})