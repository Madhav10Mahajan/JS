let person = {
  name: "madhav",
  age: 23,
};
let bool = false;
let string = "rohan";
let num = 10;
console.log(person.__proto__);
console.log(bool.__proto__);
console.log(string.__proto__.__proto__);
console.log(num.__proto__.__proto__);
// therefore everything in js is an object event functions are an object and we can assign them keys

function hello() {
  console.log("hello world");
}
hello.name = "madhav";
console.log(hello);
console.log(hello.name);
console.log(hello.__proto__);

// prototype chaining
// js first checks whether a function is present in the obj if not then checks its prototype


