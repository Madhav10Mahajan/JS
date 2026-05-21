// closure is a function along with its lexical scope
// first the function searches for the variable in its inner scope if it finds it then returns/logs that value
// else it searches for it in the outer scope and later in the global scope
// this chaining is called chain of scope

function outer() {
  var a = 10;
  function inner() {
    console.log(a);
  }
  console.log(a);
  return inner;
}

let x = outer();
x();

function createBase(x) {
  return function (y) {
    console.log(x + y);
  };
}
// this is called function currying this is used to create multiple copies of a function this can also be done using bind
// call,apply and bind are used for method sharing call passes arguments in form of list, apply passes them in form of an array and
// bind returns a another function which is to be called later
var addSix = createBase(6);
// addSix(10);
// addSix(90);

let squares = [];
function getSquares() {
  for (let i = 0; i <= 1000000; i++) {
    squares[i] = i * i;
  }
}
getSquares();
console.time("6");
console.log(squares[6]);
console.timeEnd("6");
console.time("12");
console.log(squares[12]);
console.timeEnd("12");

// how can you make a private countr using closures
// this is similar to module pattern

function Counter() {
  let counter = 0;

  const add = function (num) {
    counter = counter + num;
  };

  const retrieve = function () {
    return counter;
  };

  return { add, retrieve };
}

let c = Counter();

c.add(5);
c.add(10);
console.log(c.retrieve());

// module pattern we have certain private variables and functions which the user cant use directly
// so we create certain helper functions/getters to access those variables/functions inside our class

var Module = (function () {
  const private = function () {}; // private function cant be access outside
  return {
    publicMethod: function () {
      // call private function here
    },
  };
})();

// want this function to run only once
function once(func, context) {
  let ran;
  return function (...args) {
    if (func) {
      ran = func.apply(context || this, [...args]);
      func = null;
    }
    return ran;
  };
}

const hello = once(() => {
  console.log("hello");
});
hello();
hello();
hello();
hello();
hello();

// memoize polyfill used to memoize/optimize an expensive computation
// uses cache or memory to store the output for a particular variable if the calculation for the input has
// already been made then just return the output corressponding to that input else do the calculation
// store the output for that input cache

function clumsySquare(num1, num2) {
  let ans = num1;
  for (let i = 1; i <= 1000000; i++) {}
  return num1 * num2;
}

function memoize(fn) {
  let cache = {};
  return function (...args) {
    let key = JSON.stringify(args);
    if (cache[key] !== null && cache[key] !== undefined) {
      return cache[key];
    }
    let output = fn.call(this, ...args);
    cache[key] = output;
    return output;
  };
}

const optimizedSquare = memoize(clumsySquare);

console.time("firstCall");
console.log(optimizedSquare(234, 433));
console.timeEnd("firstCall");

console.time("secondCall");
console.log(optimizedSquare(234, 433));
console.timeEnd("secondCall");

// difference between closures and scope

// closure is basically a inner function wrapped inside the outer function (function + lexical scope)
// the inner funcation has access to all the varibales inside its local scope + the outer scope

// scope is a region within which we can access variables
// scope can be global, function or block scoped
// var is function scoped but not block scoped whereras const and let are both fn and block scoped
