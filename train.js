/* 
TASK K

Berilayotgan parametr tarkibida nechta unli harf bor ekanligini aniqlovchi function tuzing.

Masalan: countVowels("string") return 1

YECHIM:
*/

function countVowels (str) {
  const vowels = "aeiuo";
  let count = 0;

  for (const alphabet of str.toLowerCase()) {
    if (vowels.includes(alphabet)) {
      count++;
    }
  }

  return count;
}

const result1 = countVowels("apple");
const result2 = countVowels("Uzbekistan");

console.log("result1:", result1);
console.log("result2:", result2);




////////////////////////////////////////////////////////////////


// /* TASK F
// Yagona string argumentga ega findDoublers nomli function tuzing. Agar stringda bittadan ortiq bir xil harflar ishtirok etgan bo'lsa true yokida false natija qaytarsin.

// Masalan: findDoublers("hello") return true

// YECHIM:
// */

// function findDoublers(str) {
//     const seen_alphabets = new Set();      // new Set bu daftar desak bo'ladi. ko'rilgan harflar shu yerda saqlanadi.
    
//     const new_set = new Set(str);          // bu umumiy sintaxga aloqasi yo'q, setni ichini ko'rish uchun.
//     console.log("new_set:", new Set(str));
   
//     // for > alphabet degan o'zgaruvchiga str ning ichidagi har bir harfni joyla / degani.
//     for(const alphabet of str) {      // Sikl stringdagi harflarni birma-bir oladi. Har aylanishda char ichida bitta harf bo'ladi. "banana" uchun ketma-ket: b, a, n, a, n, a.
//         if  (seen_alphabets.has(alphabet)) {
//             return ("there are same alphabets");
//         }
//         seen_alphabets.add(alphabet);
//     }
//     return ("there is no same alphabet");
// }

// const result1 = findDoublers("banana");
// console.log("result1:", result1)

// const result2 = findDoublers("lemon");
// console.log("result2:", result2)

// console.log("==== IKKINCHI USUL ===")

// function findDoublers(str) {
//     const new_set = new Set(str);
//     console.log("new_set:", new Set(str));      // Set() ichida bir xil qiymat saqlamaydi, ya'ni str da bir xil qiymat kelsa faqat bittasini oladi.

//   return new Set(str).size < str.length;   // bu yerda agarda ikkita bir xil alifbo bo'lsa dastlabki length bilan bir xil chiqmaydi va shuni asosida true yoki false aniqlanadi
// }

// const result3 = findDoublers("potato")
// console.log("result3:",result3)

// const result4 = findDoublers("milk")
// console.log("result4:",result4)

///////////////////////////////////////////////////////////////////////////////////////

/* 
TASK D

Ikkita parametra ega function tuzing, va functioning berilgan birinchi va ikkinchi parametr qiymatlari o'zaro to'liq mos kelsa true qiymat qaytarsin.

Masalan: checkContent("mitgroup", "gmtiprou") return true

YECHIM:
*/

// function checkContent(a, b) {
//   if (a.length !== b.length) return false;

//   const one = a.split("").sort().join("");
//   const two = b.split("").sort().join("");

//   return one === two;
// }

// const result1 = checkContent("apple", "apl");
// console.log("Result:", result1);

// const result2 = checkContent("lemon", "melon");
// console.log("Result:", result2);



///////////////////////////////////////////////////////////////////////////////////////////////////////////////

/*TASK-C

Shop nomli class tuzing, va bu class 3 xill parametr qabul qilsin.
Hamda classning quyidagdek 3'ta metodi bo'lsin:

1) qoldiq
2) sotish
3) qabul

Har bir metod ishga tushgan vaqtda log qilinsin
*/

// // YECHIM

// class Shop {
//   constructor(apple, bread, juice) {
//     this.products = { apple, bread, juice };
//   }

//   // Joriy vaqtni ko'rsatish
//   time() {
//     const now = new Date();
//     const oclock = String(now.getHours()).padStart(2, "0");    // getHours va padStart bular "Date" calssining tayyor metodlari.
//     const min = String(now.getMinutes()).padStart(2, "0");     // (2,"0") => agar daqiqa 1 xonali bo'lsa oldiga 0 qo'y degani.
//     return `${oclock}:${min}`;
//   }

//   left() {
//     const { apple, bread, juice } = this.products;
//     return `Now ${this.time()}.
//       there are ${apple} apple, ${bread} bread and ${juice} juice.`;
//   }

//   sell(name, count) {
//     if (!(name in this.products)) {
//       return `Now ${this.time()}.
//           "${name}" does not exist`;
//     }
//     if (this.products[name] < count) {
//       return `Now ${this.time()}.
//           Insufficient stock: ${name} only ${this.products[name]} exist`;
//     }

//     this.products[name] -= count;
//     return `Now ${this.time()}.
//         ${count} ${name} sold`;
//   }

//   receive(name, count) {
//     if (!(name in this.products)) {
//       return `Now ${this.time()}.
//           "${name}" does not exist`;
//     }

//     this.products[name] += count;
//     return `Now ${this.time()}.
//         ${count} ${name} received.`;
//   }
// }

// checking
// const shop = new Shop(2, 4, 3);

// const result = shop.left();
// console.log(result);

// const result2 = shop.sell("apple", 7);
// console.log(result2);


// const result2 = shop.sell("juice", 2);
// console.log(result2);

// const result3 = shop.sell("milk", 3);
// console.log(result3);

// const result4 = shop.receive("juice", 4);
// console.log(result4);


// const result2 = shop.sell("juice", 6);
// console.log(result2);

// const result5 = shop.receive("water", 4);
// console.log(result5);

// const result = shop.left();
// console.log(result);

///////////////////////////////////////////////////////////////////////////////////////////////////////


/* MIT TASK - B
MASALA SHARTI:
shunday function tuzingki, bu function yagona parametrga ega bo'lib string tarkibidagi sonlar miqdorini qaytarsin.
*/
// // YECHIM:

// function countDigits(str) {
//   let count = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (str[i] >= "0" && str[i] <= "9") {
//       count++;
//     }
//   }

//   return count;
// }

// console.log(countDigits("adh974nn2b35nn55n"));   // bunda: 8
// console.log(countDigits("abc"));                  // bunda: 0
// console.log(countDigits("1235405"));                // bunda: 7




/* MIT task-A

Harf sifatida kiritilgan birinchi parametr, kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi Funktsiya tuzing
*/
// // Masalani yechimi:

// function countLetter(letter, text) {
//     let count = 0;

//     for (let i = 0; i < text.length; i++) {
//         if (text[i] === letter) {
//             count++;
//         }
//     }

//     return count;
// }

// const result = countLetter("o", "hello world");
// console.log("result:", result);


// 21-DARS / CALLBACK FUNCTION

// console.log("Jack Ma gives advice🎤");

// const list = [
//     "Be a good student and study hard", // 0-20
//     "Follow a right Boss and make lots of mistakes", // 20-30
//     "Start to work for yourself",                    // 30-40
//     "Do what you are the best!",                     // 40-50
//     "Support youth 🤝💵",                          // 50-60
//     "Relax 😎"                                    // 60 +
// ];

// // parametrda=> a= age; 
// function giveAdvice(a, callback) {
//     if(typeof a !== "number") callback("insert a number!", null);    // callbackning birinchi qismi error, ikkinchi qismi dataga tegishli. 
//         else if(a <= 20) callback(null, list[0]);
//         else if(a > 20 && a <= 30) callback(null, list[1]);
//         else if(a > 30 && a <= 40) callback(null, list[2]);
//         else if(a > 40 && a <= 50) callback(null, list[3]);
//         else if(a > 50 && a <= 60) callback(null, list[4]);
//         else {
//             setTimeout(function (){
//                 callback(null, list[5]);
//             }, 5000);
//         }
//     };

//     // 1) dastalbki tartibda passed here 0, giveadvice va passed here 1 ishga tushadi.
//     // 2) bu urinishda settimeout qo'ydik, va dastal 0 va 1 keyin advice ishga tushadi. 
//     console.log("passed here 0");
//           // bu yerda parametr sifatida funciton ishga tushadi.
//     giveAdvice(88, (err,data) => {
//         if(err) console.log("ERROR:", err);
//         else {
//             console.log("javob:", data);
//         }
//     });  

//     console.log("passed here 1");


// // 22 - DARS / ASYNCHRONOUS FUNCTIONLARNI QO'LLASH


// console.log("Jack Ma gives advice🎤");

// const list = [
//     "Be a good student and study hard", // 0-20
//     "Follow a right Boss and make lots of mistakes", // 20-30
//     "Start to work for yourself",                    // 30-40
//     "Do what you are the best!",                     // 40-50
//     "Support youth 🤝💵",                          // 50-60
//     "Relax 😎"                                    // 60 +
// ];

//// parametrda=> a= age; 
// async function giveAdvice(a) {
//     if(typeof a !== "number") throw new Error("insert a number!"); 
//         else if(a <= 20) return list[0];
//         else if(a > 20 && a <= 30) return list[1];
//         else if(a > 30 && a <= 40) return list[2];
//         else if(a > 40 && a <= 50) return list[3];
//         else if(a > 50 && a <= 60) return list[4];
//         else {
//             return list[5];
//             // setTimeout(function (){
//             //     return list[5];
//             // }, 5000);
//         }
//     };
    // // bu yerda faqat definitionda async functiondan foydalandik, call da then va catch dan foydalandik. 
    // // quyidagi tartibda dastlab 0 va 1 keyin advice chiqadi. sabab: dastlab sync keyin async functionlar ishga tushadi.
    // // agarda shu yerda boshqa yoshlarni ham so'ramoqchi bo'lsak, callbackhell- o'ta noqulay code hozil bo'ladi. biz quyida boshqa usuldan foydalanamiz.
    // console.log("passed here 0");

    // giveAdvice(90).then(data => { 
    //     console.log("Javob:", data);
    // })
    // .catch((err) => {
    //     console.log("ERROR:", err);
    // });

    // console.log("passed here 1");

    // // async / await lardan foydalandik. javoblar tartib bilan chiqadi.
    // async function run() {
    //     let javob = await giveAdvice(17);
    //     console.log(javob);
    //     javob = await giveAdvice(34);
    //     console.log(javob);
    //     javob = await giveAdvice(56);
    //     console.log(javob);
    // };
    // run();


// // promise bilan  settimeoutni ishga tushirib ko'ramiz.


    // async function giveAdvice(a) {
    // if(typeof a !== "number") throw new Error("insert a number!"); 
    //     else if(a <= 20) return list[0];
    //     else if(a > 20 && a <= 30) return list[1];
    //     else if(a > 30 && a <= 40) return list[2];
    //     else if(a > 40 && a <= 50) return list[3];
    //     else if(a > 50 && a <= 60) return list[4];
    //     else {
    //         return new Promise((resolve, reject) => {
    //             // setTimeout( () => {          // setintervalni sinab ko'rish uchun bu qator yopildi.
    //                 setInterval( () => {
    //                 resolve(list[5]);
    //             }, 1000);
    //         });
    //     }
    // };


    // async function run() {
    //     let javob = await giveAdvice(69);
    //     console.log(javob);
    //     // javob = await giveAdvice(77);    // setinterval qo'yib tekshirish uchun bitta javob qoldi.
    //     // console.log(javob);
    //     // javob = await giveAdvice(40);
    //     // console.log(javob);
    // };
    // run();

    // // !!! set intervalni buyerda foydalanib ko'rdik. lekin natija faqat bir marta chiqdi. function to'xtadi. / Agarda shu yerda call back yozsak, javobni qayta qayta uzataveradi.



// ////  CALLBACK FUNCTION BILAN QAYTA ISHLAB KO'RAMIZ.

// console.log("Jack Ma gives advice🎤");

// const list = [
//     "Be a good student and study hard", // 0-20
//     "Follow a right Boss and make lots of mistakes", // 20-30
//     "Start to work for yourself",                    // 30-40
//     "Do what you are the best!",                     // 40-50
//     "Support youth 🤝💵",                          // 50-60
//     "Relax 😎"                                    // 60 +
// ];

// // parametrda=> a= age; 
// function giveAdvice(a, callback) {
//     if(typeof a !== "number") callback("insert a number!", null);
//         else if(a <= 20) callback(null, list[0]);
//         else if(a > 20 && a <= 30) callback(null, list[1]);
//         else if(a > 30 && a <= 40) callback(null, list[2]);
//         else if(a > 40 && a <= 50) callback(null, list[3]);
//         else if(a > 50 && a <= 60) callback(null, list[4]);
//         else {
//             setInterval(function (){
//                 callback(null, list[3]);    // listni qiymati qaysi index bo'lsa shuni interval takror qaytaradi.
//             }, 2000);
//         }
//     };

//     console.log("passed here 0");
//     giveAdvice(35, (err,data) => {
//         if(err) console.log("ERROR:", err);
//         else {
//             console.log("javob:", data);
//         }
//     }); 

//     console.log("passed here 1");