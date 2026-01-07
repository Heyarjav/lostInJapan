const express = require('express');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const { signUpSchema, roleSchema, loginSchema, showSchema } = require('./types');
const { userModel, showModel } = require('./models');
const { middleware } = require('./middleware')
mongoose.connect("mongodb+srv://arjavavi18:dbArjavPassword@cluster0.caje1cu.mongodb.net/movie-ticket")

app.post("/signup", async (req, res) => {
    const { username, password, email, role } = req.body;

    const roleValidation = roleSchema.safeParse({ role });
    if (!roleValidation.success) {
        return res.status(400).json({ message: "Role must be either user or admin" });
    }

    const { data, success } = signUpSchema.safeParse({ username, password, email });
    if (!success) {
        res.status(400).json({
            message: "username, email and password are required",
        })
        return
    }

    const userExists = await userModel.findOne({
        email: data.email
    })

    if (userExists) {
        res.status(409).json({
            message: "User with this email or username already exists"
        })
        return
    }

    const user = await userModel.create({
        username: data.username,
        email: data.email,
        password: data.password,
        role: role
    })

    res.status(201).json({
        message: "Signup Successful",
        userId: user._id,
        role: role
    })
})

app.post("/login", async (req, res) => {
    const { data, success } = loginSchema.safeParse(req.body);
    if (!success) {
        res.status(400).json({
            message: "email and password are required"
        })
        return
    }

    const check = await userModel.findOne({
        email: data.email,
        password: data.password
    })

    if (!check) {
        res.status(401).json({
            message: "Invalid email or password"
        })
        return
    }
    const token = jwt.sign({
        userId: check._id,
        role: check.role
    }, "secret");

    res.status(200).json(
        {
            "message": "Login successful",
            "token": token,
            "userId": check._id,
            "role": check.role
        }

    )
})

app.post("/shows", middleware, async (req, res) => {
    if (req.role != admin) {
        res.status(403).json({ message: "Only admin can create shows" })
    }
    const { data, success } = showSchema.safeParse(req.body);
    if (!success) {
        res.status(400).json(
            { message: "movieName, showTime, ticketPrice and availableTickets are required" }
        )
        return
    }

    if (data.AvailableTickets <= 0 || data.ticketPrice <= 0) {
        res.status(400).json(
            { message: "ticketPrice and availableTickets must be greater than 0" }
        )
        return
    }
    console.log(data);
    const show = await showModel.create(
        data
    )

    res.json({
        message: "Show created successfully",
        showId: show._id
    }
    )
})
app.listen(3000, () => {
    console.log("server running")
})
