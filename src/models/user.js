const mongoose = require("mongoose")
const Schema = mongoose.Schema;

const UserSchema = new Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    email: {
        type: String
    },
    gender: {
        type: String
    },
    age: {
        type: Number
    },
    password: {
        type: String
    }
})

const User = mongoose.model("Users", UserSchema)

module.exports = { User }