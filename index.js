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
        //adding id to posts 
        id: "1a",
        username : "apnacollege",
        content : "I love coding",
    },
    {
        id: "2b",
        username : "KanikaSinghal",
        content : "Hard work is important to achieve success",
    },
    {
        id: "3c",
        username : "RahulKumar",
        content : "I got selecting for my 1st internship!",
    }
]

//basic route
//rendering the ejs file of all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

//GET to serve the form to get the new data from user to add a new post and sent the details to server or in the backend
//step1 of POST
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

//POST to add new post -> call after submitting the form
app.post("/posts", (req, res) => {
    //console.log(req.body);
    //adding new post data in the posts array
    let { username, content } = req.body;
    posts.push({ username, content });
    //res.send("Post request working");
    res.redirect("/posts"); //sending GET request and redirect to all posts page 
});

//GET the posts through id 
app.get("/posts/:id", (req, res) => {
    let {id} = req.params;
    console.log(id);
    //finding correct id for the posts
    let post = posts.find((p) => id === p.id); //compare the id written tot he actual posts id
    //printing the post of that id
    //console.log(post);
    //res.send("request working");
    res.render("show.ejs", { post });
});

app.listen(port, () => {
    console.log("Listening to port : 3000");
});