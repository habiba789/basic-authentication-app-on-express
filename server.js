const express = require("express");
const app = express();
require("dotenv").config();
app.use(express.json());

require("./utils/connection");

const userModel = require("./models/userModels");

const PORT = process.env.PORT

// Registration Api

app.post("/auth/register", (req, res) => {

    const { firstName, username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(404).send("Incorrect data")
    }

    userModel.create({ firstName, username, email, password })

    return res.send("user registered successfully")
})

// Login Api

app.post("/auth/login", async (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(404).send("Incorrect data")
    }

    const user = await userModel.findOne({ email });

    if (!user) {
        return res.status(404).send("User not found");
    }

    if (user.password != password) {
        return res.status(404).send("Incorrect Password");
    }

    return res.send("user loggedIn successfully")
})


app.listen(PORT, () => {
    console.log(`App is running at port ${PORT}`)
})

