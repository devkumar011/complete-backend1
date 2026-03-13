const mongoose = require("mongoose");

async function connectDB(){
    await mongoose.connect("mongodb+srv://yt:wfhcRpIChz96Yzs7@yt-complete-backend.2pupdgh.mongodb.net/halley")

    console.log("connected to database")
}
module.exports = connectDB;