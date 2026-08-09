// console.log("I am learning backend...");

// Express.js server
require('dotenv').config(); // to use dotenv
const express = require("express");
const app = express();
// const port = 3000;

app.get('/home', (req, res) => {
  res.send("Hello! It is a home page");
});

app.get('/twitter', (req, res)=>{
    res.send("I am Tanu Agarwal");
});

app.get('/login', (req, res)=>{
    res.send('<center><h1>You Can Login Here</h1></center>');
});

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });

app.listen(process.env.PORT, ()=>{
    console.log(process.env.PORT);
    console.log(`Example app listening on port ${process.env.PORT}`);
});