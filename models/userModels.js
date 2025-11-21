const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    firstName : String,
    username : String,
    email : String,
    password : String
})

const userModel = new mongoose.model("Users", userSchema);

module.exports = userModel;