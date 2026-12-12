console.log("Web Serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();
// const fs = require('fs');

// let user;   // biz sohta database yaratdik(file shaklda) va author fileni qurishda foydalandik.

// fs.readFile("database/user.json", "utf8", (err, data) => {
//     if (err) {
//         console.log("ERROR:", err);
//     } else {
//         user = JSON.parse(data);
//     }
// });

// MongoDB connect
const db =require("./server").db();
const MongoDB = require("mongodb");

// 1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 2: Session code
// 3: Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing code
app.post("/create-item", (req, res) => {
  console.log("user entered/create-item");
  // console.log(req.body);
  // res.end("success");    //// inputga malumot kiritgandan keyin shu chiqadi. tekshirish uchun qilindi.
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({reja:new_reja}, (err, data) => {
    console.log(data.ops);
    res.json(data.ops[0]);

    //     if(err) {
//     console.log(err);
//   res.end("smth went wrong");
// } else {
//   res.end("added successfully");
// }
  });
});

// app.get('/author', (req, res) => {
//   res.render("author", {user: user})
// });

app.post("/delete-item", (req, res) => {
  const id =req.body.id;
  // console.log("mana id:", id);
  db.collection("plans").deleteOne({_id: new MongoDB.ObjectId(id)}, function(err,data) {
    res.json({state: "muvaffaqqiyatli"});
  })
})

app.post("/edit-item", (req, res) => {
  const malumot = req.body;    // axios yubordi req.bodyni.
  console.log("frontenddan dmalumot:", malumot);
  db.collection("plans").findOneAndUpdate(
    {_id: new MongoDB.ObjectId(malumot.id)}, 
    {$set: {reja: malumot.new_input}}, // bu:databaseda "reja:" nomli malumot bor. req bodyda => new_inputda kelgan malumotni serverga kirit degani.
    function(err, data) {
      res.json({natija: "muvaffaqqiyatli"});  // bu: databasedan o'zgartirilgan malumotni olib res.json formatda axiosga yubordi. .then qabul qiladi.
    }
  );
});

app.post("/delete-all", (req, res) => {
  if(req.body.delete_all) {
    db.collection("plans").deleteMany(function() {
      res.json({ natija: "all plans deleted"});
    })
  }
});

app.get("/", function (req, res) {
  console.log("user entered/");
  db.collection("plans")
  .find()
  .toArray((err, data) => {
    if(err) {
      console.log(err);
      res.end("something went wrong");
      } else {
        // console.log(data);
        res.render("reja", {items: data});
      }
  });
});


module.exports = app;