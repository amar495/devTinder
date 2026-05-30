const express = require("express")
const PORT = 3000
const app = express()

app.use("/test", (req, res) => {
    res.send("Test Tinder...!")
})

app.use((req, res) => {
    res.send("Hello Tinder...!")
})


app.listen(PORT, () => {
    console.log("Server is listening on PORT: 3000")
})