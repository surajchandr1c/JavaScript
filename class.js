// // 1
// const numbers = [1, 2, 3, 4];
// const cubes = numbers.map(num => num ** 3);
// console.log("Cubes:", cubes); 



// // 2
// const names = ["sviet", "btech"];
// const upperNames = names.map(name => name.toUpperCase());
// console.log("Uppercase Names:", upperNames); 



// // 3
// const tech = ["js", "react", "node"];
// tech.forEach((item, index) => {
//   console.log(`${index}: ${item}`);
// });




// // 4
// const arr1 = [1, 2];
// const arr2 = [3, 4];
// const merged = [...arr1, ...arr2];
// console.log("Merged Array:", merged); 




// // 5
// const obj = { name: "suraj" };
// const newObj = { ...obj, age: 21 };
// console.log("Cloned Object with New Property:", newObj); 




// // 6
// const sum = (...nums) => nums.reduce((acc, val) => acc + val, 0);
// console.log("Sum:", sum(1, 2, 3, 4, 5)); // 15




// // 7
// const doubleAndMerge = (...nums) => {
//   const doubled = nums.map(n => n * 2);
//   return [100, 200, ...doubled];
// };
// console.log("Double and Merge:", doubleAndMerge(1, 2, 3)); 


// Variable, Hositing, DOM Manupoation, Data Type, MAP, forEach, Spread operator, Rest operator, arrow function
//test hoga


// const num = [1, 2, 3, 4];
// const cube = num.map(num => num ** 3)
// console.log(cube);

// const num = x => x * x  
//   console.log(num(5))


// const num = (x) => {
//   if (x % 2 == 0) {
//     return "even"
//   }else{
//     return "odd"
//   }
// }

// console.log(num(21));

// const num = x => x % 2 == 0 ? "even" : "odd";  
// console.log(num(21))

// const num = [1, 2, 3, 4];
// const cube = num.map(num => num ** 3)
// console.log(cube);

// let arr = ["suraj", "javascript", "number"]


// let products = [
//   { price: 100, quantity: 2 },
//   { price: 50, quantity: 5 },
//   { price: 200, quantity: 1 }
// ]

// console.log(products.map(p => p.price));

// const total = (arr) =>{
//   let totalCost = arr.map(item =>{
//     return {
//       price: item.price,
//       quantity: item.quantity,
//       totalAmount: item.price * item.quantity,
//     }
//   })
//   return totalCost;
// }

// console.log(total(products))


// const calculateTotalCost = (items) => {
//   let result = items.map(item => {
//     return {
//       price: item.price,
//       quantity: item.quantity,
//       totalCost: item.price * item.quantity
//     };
//   });
//   return result;
// };

// console.log(calculateTotalCost(products));

// let obj = [
//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 }
// ]

// const lessPrice = (item) =>{
//   let lessAmount = item.map(items =>{
//     return {
//       name: items.name,
//       price: items.price,
//       discountPrice: items.price * 90/100,
//     }
//   })
//   return lessAmount;
// }

// console.log(lessPrice(obj))


// let user = {
//   name: "Neha",
//   address: {
//   city: "Delhi",
//   pincode: 110001
//   }
// };
//Print the user’s city.

// console.log(user.address.city)

// let products = [
//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 },
//   { name: "Tablet", price: 30000 }
// ];

// const total = (item) => {
//   item.forEach(element => {
//     allPrice{
//       name: products.
//     }
//   });
// }


// You have an array of objects representing students. Use forEach() to print each student’s name and marks.


// const students = [
//   { name: "Kartik", marks: 85 },
//   { name: "Neha", marks: 92 },
//   { name: "Amit", marks: 78 }
// ];

// students.forEach(element => {
//     console.log("Name :",element.name ,"=>", "Marks :", element.marks);
// });


// b

// const students = [
//   { name: "Kartik", marks: 85 },
//   { name: "Neha", marks: 92 },
//   { name: "Amit", marks: 78 }
// ];

// let element = students.map(num =>{
//     let mark = num.marks+5;
//     return mark;
// });
// console.log("New Mark :",element);

// 2nd

// const students = [
//   { name: "Kartik", marks: 85 },
//   { name: "Neha", marks: 92 },
//   { name: "Amit", marks: 78 }
// ];
//  let uptadeList = (items) => {
//      return items.map(item =>  {
//          return {
//              Name:item.name,
//              NewMark:item.marks+5
//          };
//      });
//  };
//  console.log("UpdateList :",uptadeList(students));





// Given an array of objects with name and age, return a new array that contains only the names of people older than 18.


// const students = [
//   { name: "Kartik", age: 25 },
//   { name: "Neha", age: 18 },
//   { name: "Amit", age: 17 }
// ];
// let List = (items) =>{
//     return items.map(item => {
//         let obj = {};
//             if(item.age > 18){
//                 obj.Name = item.name;
//                 obj.Age = item.age;
//             }
//             return obj;
//     });
// };
// console.log(List(students));


// ou have an array of numbers. Create a new array where:
//    -Even numbers are multiplied by 2
//    -Odd numbers are multiplied by 3


// const num = [1,2,3,4,5,6,7,8,9];

// let List = (items) => {
//     return items.map(item => {
//         let obj = {};
//         if(item.num % 2 === 0){
//             obj.Num = item * 2;
//         }
//         else{
//            obj.Num = item * 3;
//         }
//         return obj;
//     });
// };
// console.log(List(num));


// You have a shopping cart array. Use map() to return a new array of product names with their prices formatted as "Laptop - ₹50000".


// const cart = [
//   { name: "Laptop", price: 50000 },
//   { name: "Phone", price: 20000 }
// ];
// cart.forEach(element => {
//     console.log("Name :",element.name, "-", "Price :", element.price)
// });


// you have an array of mixed data types. Use forEach() to count how many elements are numbers.
// Output → Number count: 3

// const data = [1, "hello", true, 45, null, 89];

// let numberCount = 0;

// data.forEach(element => {
//   if (typeof element === "number") {
//     numberCount++;
//   }
// });
// console.log("Number Count:", numberCount);



// const students = [
//   { name: "Kartik", subjects: [{ name: "Math", marks: 90 }, { name: "Science", marks: 80 }] },
//   { name: "Neha", subjects: [{ name: "Math", marks: 85 }, { name: "Science", marks: 95 }] },
// ];


// const Std = (students) => {
//   students.map((sub) => {
//     subjects.forEach(element => {
//       let total = 0;
//       total += subjects.marks;
//       return {
//         name: students.name,
//         avrage : total / element.length,
//       }
//     });
//   })
// }


