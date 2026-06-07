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

app.get("/user/:id", async (req, res, next) => {
     try {
        const user = await User.findById(req.params.id, {__v:0})
        res.send({
            success: true,
            data: user
        })
    } catch (err) {
        res.status(400).send(err.message)
    }
})

app.post("/signup", async (req, res) => {
    const newUser = new User(req.body)
    try {
        await newUser.save()
        res.send("User created.")
    } catch (err) {
        res.status(400).send("Error while saving the user.", err.message)
    }
})

// Get all users except the one who is logged in
app.get("/feed/:email", async (req, res) => {
    try {
        const userlist = await User.find({email: {$ne: req.params.email}}, {__v:0})
        res.send({
            success: true,
            data: userlist
        })
    } catch (err) {
        res.status(400).send(err.message)
    }
})


// update user details
app.patch("/user", async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate({_id: req.body.userId}, req.body, {returnDocument: "after"}, {__v:0})
        res.send({
            success: true,
            data: user
        })
    } catch (err) {
        res.status(400).send(err.message)
    }
})

// delete user details
app.delete("/user", async (req, res) => {
    try {
        const user = await User.findByIdAndDelete({_id: req.body.userId}, {__v:0})
        res.send({
            success: true,
            data: user
        })
    } catch (err) {
        res.status(400).send(err.message)
    }
})  


app.get("/feed", async (req, res) => {
    try {
        const userlist = await User.find({}, {__v:0})
        res.send({
            success: true,
            data: userlist
        })
    } catch (err) {
        res.status(400).send(err.message)
    }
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