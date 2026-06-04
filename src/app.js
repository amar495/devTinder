const express = require("express")
const PORT = 3000
const app = express()

const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Forces Google & Cloudflare DNS

const { connectDB } = require("./config/database.js")
const { User } = require("./models/user.js")
app.use("/user/login", (req, res) => {
    res.send("User Logedin successfully..")
})

app.use(express.json())

app.all("/user", (req, res, next) => {
    let isValid = false
    if(isValid) {
        next()
    } else { 
        res.status(401).send("Unauthorized Request.")
    }
})

app.post("/user/add", (req, res) => {
    console.log(req.body)
    const newUser = new User(req.body)
    newUser.save()
    res.send("User created.")
})

connectDB().then((db) => {
    console.log("Connection is established !!")
    // start server now
    app.listen(PORT, () => {
        console.log("Server is listening on PORT: 3000")
    })
}).catch((err) => {
    console.log(err)
})