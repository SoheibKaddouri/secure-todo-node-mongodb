const bcrypt = require("bcrypt");
const express = require("express");
const app = express();
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const session = require("express-session");

const TodoTask = require("./models/TodoTask");
const TodoUser = require("./models/TodoUser");

dotenv.config();

app.use(express.urlencoded({ extended: true }));
app.use("/static", express.static("public"));
app.set("view engine", "ejs");

// SESSION SETUP
app.use(session({
    secret: process.env.SESSION_SECRET, //  Securely loaded from environment
    resave: false,
    saveUninitialized: true
}));

mongoose.connect(process.env.DB_CONNECT)
    .then(() => {
        console.log("Connected to db!");
        app.listen(3000, () => console.log("Server Up and running"));
    })
    .catch((err) => console.error(err));


// ----------------------
// HOME PAGE
// ----------------------
app.get('/', (req, res) => {
    res.render("todoHome.ejs");
});


// ----------------------
// LIST PAGE — READ
// ----------------------
app.get('/list', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    try {
        const taskresults = await TodoTask.find({ userId: req.session.userId });
        res.render("todo.ejs", { todoTasks: taskresults });
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});


// ----------------------
// CREATE
// ----------------------
app.post('/list', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    const todoTask = new TodoTask({
        content: req.body.content,
        userId: req.session.userId
    });

    try {
        await todoTask.save();
        res.redirect("/list");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});


// ----------------------
// DELETE
// ----------------------
app.get('/list/remove/:id', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    try {
        await TodoTask.findOneAndDelete({
            _id: req.params.id,
            userId: req.session.userId
        });

        res.redirect("/list");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});


// ----------------------
// UPDATE — GET
// ----------------------
app.get('/list/edit/:id', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    try {
        const taskedits = await TodoTask.find({ userId: req.session.userId });
        res.render("todoEdit.ejs", { todoTasks: taskedits, idTask: req.params.id });
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});


// ----------------------
// UPDATE — POST
// ----------------------
app.post('/list/edit/:id', async (req, res) => {

    if (!req.session.userId) {
        return res.redirect("/login");
    }

    try {
        await TodoTask.findOneAndUpdate(
            { _id: req.params.id, userId: req.session.userId },
            { content: req.body.content }
        );

        res.redirect("/list");
    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});


// ----------------------
// REGISTER
// ----------------------
app.get('/register', (req, res) => {
    res.render("todoRegister.ejs");
});

app.post('/register', async (req, res) => {
    try {
        // Hash the password with 10 salt rounds
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const newUser = new TodoUser({
            firstname: req.body.firstname,
            surname: req.body.surname,
            email: req.body.email,
            password: hashedPassword // Save the hashed version
        });

        await newUser.save();
        res.redirect("/login");
    } catch (err) {
        if (err.code === 11000) {
            return res.render("todoRegisterError.ejs");
        }
        console.error(err);
        res.status(500).send("Error registering user");
    }
});


// ----------------------
// LOGIN
// ----------------------
app.get('/login', (req, res) => {
    res.render("todoLogin.ejs");
});

app.post('/login', async (req, res) => {
    const email = req.body.email;
    const password = req.body.password;

    try {
        const user = await TodoUser.findOne({ email: email });

        if (user && await bcrypt.compare(password, user.password)) {
            req.session.userId = user._id;
            // 🚀 Success! Go straight to the dashboard
            return res.redirect("/list"); 
        }

        // ❌ Failure! Reload the login page with a query flag or flash message
        res.render("todoLogin.ejs", { error: "Invalid email or password" });

    } catch (err) {
        console.error(err);
        res.status(500).send("Internal server error");
    }
});