const { compile } = require("ejs");

console.log("Jack Ma gives advice🎤");

const list = [
    "Be a good student and study hard", // 0-20
    "Follow a right Boss and make lots of mistakes", // 20-30
    "Start to work for yourself",                    // 30-40
    "Do what you are the best!",                     // 40-50
    "Support youth 🤝💵",                          // 50-60
    "Relax 😎"                                    // 60 +
];

// parametrda=> a= age; 
function giveAdvice(a, callback) {
    if(typeof a !== "number") callback("insert a number!", null);    // callbackning birinchi qismi error, ikkinchi qismi dataga tegishli. 
        else if(a <= 20) callback(null, list[0]);
        else if(a > 20 && a <= 30) callback(null, list[1]);
        else if(a > 30 && a <= 40) callback(null, list[2]);
        else if(a > 40 && a <= 50) callback(null, list[3]);
        else if(a > 50 && a <= 60) callback(null, list[4]);
        else {
            setTimeout(function (){
                callback(null, list[5]);
            }, 5000);
        }
    };

    // 1) dastalbki tartibda passed here 0, giveadvice va passed here 1 ishga tushadi.
    // 2) bu urinishda settimeout qo'ydik, va dastal 0 va 1 keyin advice ishga tushadi. 
    console.log("passed here 0");
          // bu yerda parametr sifatida funciton ishga tushadi.
    giveAdvice(88, (err,data) => {
        if(err) console.log("ERROR:", err);
        else {
            console.log("javob:", data);
        }
    });  

    console.log("passed here 1");



