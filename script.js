// ------print 1 to 100 number

// for (let i = 1; i <= 20; i++) {
//   document.write(i +  "<br>");
// }


// -------print even number 1 to 20------

// for (let i =1; i<=20; i++){
//   if(i%2===0){
//     document.write(i + "<br>");
//   }
// }


// --------second option---------

// for (let i =2; i<=20; i+=2){
//   console.log(i);
// }

// ---------find even number in array---------

// const numbers = [1,2,3,4,5,6,7,8,9,10];
// const evenNumbers =numbers.filter(num => num % 2 ===0);
// document.write(evenNumbers +"<br>");


// ----------print odd number-----------

// for (let i = 1; i <=20; i +=2){
//  document.getElementById("demo").innerHTML += i + "<br>";
// }


// ---------print multiple of 5----------

// for (let i = 5; i <=100; i +=5){

//   document.getElementById("demo").innerHTML += i +"<br>";
// }

// --------reverse number from 20 to 1---------

// for (let i = 20; i >= 1; i--){
//   console.log(i);
// }




// --------------05August-----------------



// --------for of ------------

// const fruits = ["Apple ", "Banana", "Mango", "Orange"];
// let text = "";
// for (const fruit of fruits) {
//     text += fruit + "<br>";
// }

// document.write(text);


// --------for in----------------
// const fruits = ["Apple ", "Banana", "Mango", "Orange"];
// let text = "";
// for (const fruit in fruits) {
//     text += fruit + "<br>";
// }

// document.write(text);


// -----------forEach method------------

// const fruits = ["Apple ", "Banana", "Mango", "Orange"];
// let text = "";
// fruits.forEach(fruitFunction);
// document.getElementById("demo").innerHTML =text;
// function fruitFunction(value , index, array) {
//   text += value + "<br>";
// }


// -----------map method------------
// const numbers = [1, 2, 3, 4, 5];
// const doubledNumbers = numbers.map(a => a * 2);
// console.log(doubledNumbers); 

// -----------uppercase using map method------------
// const employees = ["Suraj","Rahul","Amit"]
// const CapitalLetters = employees.map(employee => employee.toUpperCase());
// document.getElementById("demo").innerHTML = CapitalLetters;

// -----------filter even number------------
// const numbers = [11, 22, 33, 44, 55, 66,];
// const evenNumbers = numbers.filter(num => num % 2 === 0);
// document.write(evenNumbers);

// ----------filter Greater than 60 --------------
// const marks = [45, 67, 89, 34, 90, 56];
// const greater = marks.filter(mark => mark > 60);
// document.write(greater);


// ----------total sum by reduce---------------
// const numbers = [10, 20, 30, 40];
// const total = numbers.reduce((a,b) => a + b, 0);
// document.write("Total sum is: " + total);

// ---------multiply using reduce method------------
// const numbers = [2, 3, 4];
// const multiplied = numbers.reduce((a, b) => a * b, 1);
// alert("Multiplication is: " + multiplied);

// -----------all marks greater than 90 by every method------------
// const marks = [45, 56, 90, 78];
// const greater = marks.every(mark => mark > 90);
// document.getElementById("demo").innerHTML = greater;

// ------------check any marks greater than 90 by some method------------
// const marks = [20, 45,150,90];
// const greater = marks.some(marks => marks > 100);
// document.write(greater);

// ------------ convert javascript into array --------------
// let text = "JavaScript";
// const myArray = Array.from(text);
// document.write(myArray);

// --------print index using key-----------
// const students = ["Ashish", "Vikash","Suraj", "Amit"];
// const studentskey = students.keys();
// text = "";
// for (const key of studentskey) {
//   text += key + "<br>";
// }
// document.write(text);

// ---------print key value using entries------------
// const students = ["Ashish", "Vikash","Suraj", "Amit"];
// const allstudents = students.entries();
// for (const student of allstudents) {
//   document.write(student + "<br>");
// }


// -------------replace blue into black using with----------
// const color = ["Red", "Green", "Blue", "Yellow"];
// const newColor = color.with(2, "Black");
// document.write(newColor);

// --------merge [123] and [456] using spread operator------------
// const number1 = [1, 2, 3];
// const number2 = [4, 5, 6];
// const number3 = [...number1, ...number2];
// confirm(number3);


// ----------copy array using spread operator------------

// const number = [1, 2, 3, 4, 5];
// const copyNumber = [...number];
// document.write(copyNumber);

// ---------flatten using flatmap method------------
// const numbers = [[1], [2], [3], [4]];
// const removeNested = numbers.flatMap(num => num);
// document.write(removeNested);

// ------- create square using map ------------
const number = [2, 3, 4, 5];
const square = number.map(x=> x * x);
console.log(square);
