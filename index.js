const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

//reuiring uuid package to create new id's for new posts
//const { v4: uuidv4 } = require('uuid'); //not working
const crypto = require('crypto');

//require override package -> GET OR POST to PATCH, PUT OR DELETE
const methodOverride = require("method-override");

//parsing every type of data
app.use(express.urlencoded({ extended: true }));

//override method
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

//creating an array of posts
let posts = [
    {
        //adding id to posts 
        id: crypto.randomUUID(), //generating random id's
        username : "apnacollege",
        content : "I love coding",
    },
    {
        id: crypto.randomUUID(),
        username : "KanikaSinghal",
        content : "Hard work is important to achieve success",
    },
    {
        id: crypto.randomUUID(),
        username : "RahulKumar",
        content : "I got selected for my 1st internship!",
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
    
    //creating new id for new post
    let id = crypto.randomUUID();
    posts.push({ id, username, content });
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

//PATCH -> Update specific post (content)
app.patch("/posts/:id", (req, res) => {
    let { id } = req.params;
    let newContent = req.body.content;
    //console.log(newContent);
    //update the data
    let post = posts.find((p) => id === p.id); 
    post.content = newContent;
    console.log(post);
    //console.log(id);
    //res.send("PATCH request working");
    res.redirect("/posts");
});

//request to edit post
app.get("/posts/:id/edit", (req, res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id); 
    res.render("edit.ejs", { post });
});

//to delete post
app.delete("/posts/:id", (req, res) => {
    let { id } = req.params;
    posts = posts.filter((p) => id !== p.id);
    //res.send("Delete seccess");
    res.redirect("/posts");
});

app.listen(port, () => {
    console.log("Listening to port : 3000");
});