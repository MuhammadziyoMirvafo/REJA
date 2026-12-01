console.log('BRR: loyiha boshlandi.');

const express = require('express');
const app = express();
const http = require("http");

// 1 
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));


// 2 
// 3
app.set("views", "views");
app.set("view engine", "ejs");

// 4
app.get("/hello",  function (req, res) {
    res.send(`<h1 style = "color: red"> HELLO WORLD </h1>`);
});
app.get("/gift",  function (req, res) {
    res.send(`siz sovg'alar bo'limidasiz`);
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function() {
    console.log(`the server is running succesfully on port: ${PORT}`);
});

