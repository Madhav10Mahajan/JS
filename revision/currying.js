// currying in js
// convert function(a,b) => function(a)(b);

function f(a, b) {
  console.log(a, b);
}

function f1(a) {
  return (b) => {
    console.log(a, b);
  };
}
f(2, 3);
f1(2)(3);

function sum(a) {
  return (b) => {
    return (c) => {
      return a + b + c;
    };
  };
}
console.log(sum(1)(2)(3));

function sum2(a) {
  return (b) => {
    if (b == null || b == undefined) {
      return a;
    }
    return sum2(a + b);
  };
}
console.log(sum2(1)(2)(3)(4)());

// currying is used to create copies of a function for eg multiply we can create multiplyBy2/3 using closures/bind

// evaluate('sum')(2)(9)
// evaluate('mutliply')(3)(4)

function evaluate(type) {
  if (type == "sum") {
    return (a) => {
      return (b) => {
        return a + b;
      };
    };
  } else if (type == "multiply") {
    return (a) => {
      return (b) => {
        return a * b;
      };
    };
  } else if (type == "divide") {
    return (a) => {
      return (b) => {
        return a / b;
      };
    };
  }
  return (a) => {
    return (b) => {
      return a - b;
    };
  };
}
console.log(evaluate("sum")(2)(7));
console.log(evaluate("multiply")(2)(7));
console.log(evaluate("subtract")(2)(7));
console.log(evaluate("divide")(2)(7));

// no nested functions in currying is equal to the no of arguments
// if no of nested functions is less than the no of arguemnts then its called partial application

// implemenation to convert a normal func to curried func
function curry(func) {
  return function curriedFunc(...args) {
    if (args.length >= func.length) {
      return func(...args);
    } else {
      return function (...next) {
        return curriedFunc(...args, ...next);
      };
    }
  };
}
let sum = (a, b, c, d) => {
  return a + b + c + d;
};
const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3)(4));

