const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const UserModel = require('./models/Users')
const app = express()
app.use(cors())
app.use(express.json());

mongoose.connect("mongodb://bablu:2504@ac-qvhta0l-shard-00-00.4c38pxr.mongodb.net:27017,ac-qvhta0l-shard-00-01.4c38pxr.mongodb.net:27017,ac-qvhta0l-shard-00-02.4c38pxr.mongodb.net:27017/mern?ssl=true&replicaSet=atlas-1257ac-shard-0&authSource=admin&retryWrites=true&w=majority")

app.get("/getUsers",(req,res)=>{
    UserModel.find({}).then(function(users){
        res.json(users)
    }).catch(function(err){
        res.json(err)
    })
})

app.post("/createUser",async(req,res)=>{
    const user = req.body;
    const newUser = new UserModel(user);
    await newUser.save()
    res.json(user);
})
app.listen(3001,()=>{
    console.log('Server is running on port 3001')
})
