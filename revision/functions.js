function hello() {
  // function statement/declarations
  console.log("hello");
}

let hello2 = function () {
  // function expression
};

let hello3 = () => {
  // arrow notation
};

(function solve(a, b) {
  console.log(a + b);
})(2, 3); // IIFE immediately invoked function expression (they are called immediately just after we write the function defination)

for (var i = 0; i < 5; i++) {
  setTimeout(() => {
    console.log(i);
  }, i * 1000);
}

// functions are hoisted completely with their definations

abc();

function abc() {
  console.log(x);
  var x = 10;
  console.log("hello madhav");
}

function madhav(a, b) {
  // params/parameter
}

madhav(3, 4); // arguments

// when the arguments are spread in params then it is called rest operator but when passed using ... when calling the function it is called spread operator

// callback function is a function which is passed inside another function as an argument which is top be called later is called callback function

// let arr = [1, 2, 3];
// console.log(
//   arr.map((item, i, arr) => {
//     return arr[i] / 3;
//   }),
// );
function printName(name) {
  console.log("hello my name is " + name);
}

function processQuery(callback) {
  callback("raj");
}

processQuery(printName);

// window.addEventListener('click',()=>{})

let user = {
  name: "rohit",

  printName1: () => {
    console.log("hi everyone my name is " + this.name);
  },
  printName2: function () {
    console.log("hi everyone my name is " + this.name);
  },
};

user.printName1();
user.printName2();
