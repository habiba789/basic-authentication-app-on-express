const mongoose = require("mongoose");

mongoose.connect(process.env.DB_URI)
.then(()=>{
    console.log("Db connected successfully")
})
.catch(()=>{
    console.log("Error connecting db")
})