//Write a program to find largest number in an array.
// let input = [12, 45, 2, 67, 33];
// let larg = [0];

// for(num of input ){
//   if( num > larg ){
//     larg = num;
//   }
// }
// console.log(larg)


//write a program to reverse a string without using built-in methods.
// let input = "Suraj";
// let reverse = "";

// for(let i=input.length-1; i>= 0; i--) {
//     reverse += input[i];
// }

// console.log(reverse);

//write a program to check if a number is prime.
// let num = 2;

// if(num % 2 == 0){
//     console.log("Given num is prime no")
// }else{
//   console.log("Given num is not prime no")
// }


//write a program to find the factorial of a number.
// let num = 5;
// let factorial = 1;

// if(num >= 1) {
//     for(let i = 1; i <= num; i++){
//         factorial *=i;
//     }
//     console.log(`The factorial of ${num} = ${factorial}`)
// } else{
//     console.log("enter the positvie no.")
// }


//write a program to check if a string is a palindrome.
// function isPalindrome(input) {
//     let str = String(input).toLowerCase();
//     str = str.replace(/[^a-z0-9]/g, '');
//     let reversed = str.split('').reverse().join('');
//     return str === reversed;
// }

// let testInputs = ["Madam", 121, "A man, a plan, a canal: Panama", "hello", "No lemon, no melon"];
// for (let item of testInputs) {
//     if (isPalindrome(item)) {
//         console.log(` ${item}" is a palindrome`);
//     } else {
//         console.log(`"${item}" is not a palindrome`);
//     }
// }


//write a program to find the second largest number in an array.
// let num = [-12, -45, -2, -67, -33];
// let Fl= -Infinity;
// let Sl = -Infinity;

// for(let nums of num){
//     if(nums > Fl){
//         Sl = Fl;
//         Fl = nums;
//     }else if(nums > Sl && nums<Fl){
//         Sl = nums
//     }
// }
// console.log(Fl)
// console.log(Sl)


//write a program to count the number of vowels in a string.

// let str = "srj"
// let vowels = "aeiou"
// let count = 0;

// if(typeof(str) == "string"){
//     for(let strs of str.toLowerCase()){
//     if(vowels.includes(strs)){
//         count++
//     }
// }
//     console.log(count)
// }else{
//     console.log("not string")
// }


//write a program to remove duplicate elements from an array.
// let arr = [1, 2, 3, 1, 4, 5, 3]
// let ele = [];

// for(let num of arr){
//     if(!ele.includes(num)){
//         ele.push(num)
//     }
// }

// console.log(ele)

// let numbers = [1, 2, 3, 2, 4, 1, 5];
// let unique = [];

// for (let i = 0; i < numbers.length; i++) {
//     let isDuplicate = false;

// for (let j = 0; j < unique.length; j++) {
//     if (numbers[i] === unique[j]) {
//         isDuplicate = true;
//         break; 
//     }
// }

//     if (!isDuplicate) {
//         unique[unique.length] = numbers[i];
//     }
// }

// console.log(unique);


//write a program to sort an array without using sort().

// write a program ot find the sum of  intersection of two arrays.


// let arr = [16, 12, 46, 25, 37, 73, 69, 42]

// let sum = 0;

// for ( let num of arr ){
//     sum += num;
// }
// console.log(sum)


// write a program to find the intersection of two arrays.

// let arr1 = [16, 12, 46, 25, 37, 73, 69, 42]

// let arr2 = [10, 20, 25, 69, 16, 50, 60, 55]


//Write a program to merge two arrays without duplicates
// let arr1 = [16, 12, 46, 25, 37, 73, 69, 42]
// let arr2 = [10, 20, 12, 25, 16, 73, 60, 55]

// let marged = [...arr1, ...arr2]
// let uniqueM = [];

// for(num of marged){
//     if(!uniqueM.includes(num)){
//         uniqueM.push(num)
//     }
// }
// console.log(uniqueM)


//Write a program to find the missing number in an array from 1 to n
//Write a program to rotate an array by k positions

//. Write a program to find the maximum and minimum in an array.

// let arr = [16, 12, 46, 25, 37, 73, 69, 42]

// let max = arr[0];
// let min = arr[0];

// for(let i = 1; i < arr.length; i++){
//     if ( max <= arr[i]) {
//         max = arr[i]
//     }if(arr[i] <= min) {
//         min = arr[i];
//     }
// }
// console.log(min, max)

// let max = Math.max(...arr);
// let min = Math.min(...arr);

// console.log(max, min)

//Write a program to check if two strings are anagrams.

let str1 = "Suraj"
let str2 = "arjus"

