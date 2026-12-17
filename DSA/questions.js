// function sum(arr) {
//   let sum = 0;
//   for (let i= 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// const { text } = require("express");

// console.log(sum([2, 4, 6]));



// const express = require("express")
// const app = express();

// // Middleware
// app.use(express.json());

// //test route
// app.get("/", (req, res) => {
//   res.send("server runs");
// })


// app.get("/sum", (req, res) => {
//   res.send("i am sum page")
//   const numbers = req.body.numbers;

//   if (!Array.isArray(numbers)) {
//     return res.status(400).json({ error: "numbers must be an array" });
//   }


//   let sum = 0;
//   for(let i = 0; i< numbers.length; i++) {
//     sum +=numbers[i];
//   }

//   res.json({ sum });
// });


// //prot
// app.listen(3000, () => {
//   console.log("server running on port 3000")
// })/





// const express = require("express")
// const app = express()


// // Middleware
// app.use(express.json())

// //rout
// app.get("/", (req, res) =>{
//   res.send("server is runing");
// })

// //max rout
// app.post("/max", (req, res) =>{
//   const numbers = req.body.numbers;

//   if(!Array.isArray(numbers)) {
//       return res.status(404).json({ error:"no an array" })
//   }

//   if (numbers.length ===0 ){
//     return res.status(404).json({ error: "array cannot be empty" })
//   }
  
//   let max = numbers[0];
//   for(let i = 1; i<numbers.length; i++){
//     if(numbers [i] > max) {
//       max = numbers[i]
//     }
//   }
//     res.json({ max })
// })


// //port 
// app.listen(4000, () =>{
//     console.log("server is running on port 4000")
// })



// let numbers = [3, 7, 2, 9, 4];


// let largest = numbers[0];

// for(let i=1; i< numbers.length; i++){
//   if(numbers[i] > largest){
//     largest = numbers[i]
//   }
// }

// console.log(largest)


// let numbers = [3, 7, 2, 9, 4];

// let fiL = -Infinity;
// let seL = -Infinity;

// for (let i = 0; i< numbers.length; i++) {
//   let num = numbers[i];

//   if (num > fiL) {
//     seL = fiL;
//     fiL = num;
//   } else if (num > seL && num < fiL){
//     seL = num;
//   }
// }

// console.log(seL)

// let x = true;
// let y = x &&= 10;

// let x = false;
// let y = x &&= 10;


// let x = 1;
// let y = x &&= 10;

// let x = 0;
// let y = x &&= 10;

// let x = null;
// let y = x &&= 10;

// let x = true;
// let y = x ||= 10;

// let x = 10;
// let y = 5;
// x ??= y;
// console.log (x);

// let text = "12345";

// let min = Math.min(...text);
// let max = Math.max(...text);

// console.log(min, max)

// let text1 = "A";
// let text2 = "B";
// let result = text1 < text2;


// let text1 = "20";
// let text2 = "5";
// let result = text1 < text2;

// console.log(result);

// age = "2";
// if (isNaN(age)) {
//   voteable = "Input is not a number";
// } else {
//   voteable = (age < 18) ? "Too young" : "Old enough";
// }

//   console.log(voteable);


// let x = 4;
// if(x == 3){
//   console.log("equle")
// }else{
//   console.log("!equal")
// }

// age = 19;
// let text = (age < 18) ? "Minor" : "Adult";

// console.log(text);


//Ternary syntax;

// (condition) ? expression1 : expression2;

// let day;
// let date = new Date().getDay()

// switch (date) {
//   case 0:
//     day = "Sunday";
//     break;
//   case 1:
//     day = "Monday";
//     break;
//   case 2:
//     day = "Tuesday";
//     break;
//   case 3:
//     day = "Wednesday";
//     break;
//   case 4:
//     day = "Thursday";
//     break;
//   case 5:
//     day = "Friday";
//     break;
//   case 6:
//     day = "Saturday";
//     break;
//     default:
//       break;
// }

// console.log("today is " + day )

//let x = "0";
// switch (x) {
//   case 0:
//     text = "Off";
//     break;
//   case 1:
//     text = "On";
//     break;
//   default:
//     text = "No value found";
// }

// console.log(text)


// let day = "monday"
// let text = (day == "monday") ? true : false;

// console.log(text)

// let hour = 19;
// let greeting = (hour < 18) ? "good day" : "good evening";

// console.log(greeting);

// let x = Boolean(false);
// let y = new Boolean(false);

// console.log(typeof(x));
// console.log(typeof(y));

// let x = 6;
// let y = 3;

// let text = (x > 10 && y > 1) ? true : false;
// console.log(text)

// let username = "suraj";
// if(!username) {
//   console.log("username cannot be empty")
// }else{
//   console.log(username)
// }