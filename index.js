const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

//parsing every type of data
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

//creating an array of posts
let posts = [
    {
        username : "apnacollege",
        content : "I love coding",
    },
    {
        username : "KanikaSinghal",
        content : "Hard work is important to achieve success",
    },
    {
        username : "RahulKumar",
        content : "I got selecting for my 1st internship!",
    }
]

//basic route
//rendering the ejs file of all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

app.listen(port, () => {
    console.log("Listening to port : 3000");
});