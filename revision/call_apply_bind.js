// call, apply and bind used for explicit binding or method sharing

// difference between call and apply the arguments are passed a list in call
// whereas in apply they are passed as an array
function printMyName(city, country) {
  console.log(
    "hello! my name is " +
      this.name +
      " I live in " +
      city +
      " which is in " +
      country,
  );
}
let obj = {
  name: "madhav",
};
printMyName.call(obj, "Delhi", "India");
printMyName.apply(obj, ["Delhi", "India"]);

// bind doesnt call the function directly it returns a copy of the function which is to be called later

const printMyNameCopy = printMyName.bind(obj);
printMyNameCopy("Paris", "France");

// bind chaining doesnt exist once we have bind a function with an object then it will use the refrence of that object only even if we chain it with another object
function f() {
  console.log(this.name);
}
x = f.bind({ name: "madhav" }).bind({ name: "anmol" });
x();

// for arrow functions call, bind and apply doesnt work it takes the context of its lexical parent only
// no matter what object do we pass

Function.prototype.myCall = function (obj, ...args) {
  obj.fn = this;
  obj.fn(...args);
};

Function.prototype.myApply = function (obj, args) {
  if (!Array.isArray(args)) {
    throw new Error("args is not an array");
  } else if (typeof this !== "function") {
    throw new Error("function is not callable");
  }
  obj.fn = this;
  obj.fn(...args);
};

Function.prototype.myBind = function (context, ...args1) {
  let obj = context;
  let fn = this;
  if (typeof fn !== "function") {
    throw new Error(this + " is not a callable");
  }
  let params = [...args1];
  return function (...args2) {
    params = [...params, ...args2];
    fn.apply(obj, params);
  };
};

function printMyName(hobby) {
  console.log(this.name + " " + hobby);
}
printMyName.bind({ name: "madhav" })("badminton");

// function f(a,b) => f(a)(b) currying
// function multiply(a, b) {
//   return a * b;
// }
// let multiplyBy2 = multiply.bind(this, 2);
// console.log(multiplyBy2(3));
// console.log(multiplyBy2(4));

// revising concepts
Function.prototype.myBind = function (context, ...args1) {
  let fn = this;
  let obj = context;
  let params = [...args1];
  return function (...args2) {
    params = [...params, ...args2];
    fn.apply(this, params);
  };
};
