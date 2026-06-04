const mongoose = require("mongoose")

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://amar_dev_tinder:LNM7rkKJ0ruUbiXP@namastenode.qiyxvz9.mongodb.net/devTinder");
}



module.exports = {connectDB}


