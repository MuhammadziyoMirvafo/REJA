const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString = "mongodb+srv://adammirvafo21_db_user:JlMtxwHwz5LT5vB2@adam.7lkn9pa.mongodb.net/Reja"

mongodb.connect(connectionString, {
    useNewUrlParser: true, useUnifiedTopology: true,

}, (err, client) => {
    if (err) console.log("ERROR on connection MongoDB");
    else {
        console.log("MongoDB connected successfully")
        module.exports = client;


        const app = require("./app");
        const server = http.createServer(app);
        let PORT = 3002;
        server.listen(PORT, function () {
            console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
        });
    }
});
