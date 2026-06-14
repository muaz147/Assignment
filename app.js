

let myName = "Muadh";
let myAge = 18;
let favLanguage = "JavaScript";

console.log(
  "My name is " +
    myName +
    ", I am " +
    myAge +
    " years old and my favorite programming language is " +
    favLanguage,
);



let num1 = 10;
let num2 = 5;

console.log(num1 > num2);
console.log(num1 < num2);
console.log(num1 == num2);



let age = 20;
let ID = true;

console.log(age >= 18 && ID);



let counter = 10;

counter++;
counter++;
counter++;

console.log(counter);



let score = 45;

if (score >= 50) {
  console.log("Pass");
} else {
  console.log("Fail");
}



function squareNumber(num) {
  return num * num;
}

console.log(squareNumber(4));

function checkEvenOrOdd(num) {
  if (num % 2 == 0) {
    console.log("Even");
  } else {
    console.log("Odd");
  }
}

checkEvenOrOdd(7);

function calculateArea(length, width) {
  return length * width;
}

console.log(calculateArea(5, 4));
