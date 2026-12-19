const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

//parsing every type of data
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.set(express.static(path.join(__dirname, "public")));

//basic route
app.get("/", (req, res) => {
    res.send("serving working well!");
});

app.listen(port, () => {
    console.log("Listening to port : 3000");
});