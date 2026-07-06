const express = require("express");
require("dotenv").config();

const conn = require("./conn/conn");

const app = express();

conn();

app.get("/", (req, res) => {
    res.send("Hello World!!");
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});