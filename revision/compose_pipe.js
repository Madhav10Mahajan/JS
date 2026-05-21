// compose goes from right to left, pipe goes from left to right so for compose reduceRight and for pipe noraml reduce works
function addFive(num) {
  return num + 5;
}

function subFour(num) {
  return num - 4;
}

function mulTwo(num) {
  return num * 2;
}

function compose(...args) {
  return function (num) {
    let params = [...args];
    // let result = num;
    // for (let i = params.length - 1; i >= 0; i--) {
    //   let fn = params[i];
    //   result = fn(result);
    // }
    // return result;
    return params.reduceRight((acc, curr) => {
      return curr(acc);
    }, num);
  };
}
let evaluate = compose(addFive, subFour, mulTwo); // function composition higher order function
console.log(evaluate(2));
// in pipe we go from left to right instead of right to left
function pipe(...args) {
  return function (num) {
    return [...args].reduce((acc, fn) => {
      return fn(acc);
    }, num);
  };
}
console.log(pipe(addFive, subFour, mulTwo)(2)); // function composition hogher order function

// revising concepts
function pipe(...args) {
  return function (value) {
    let arr = [...args];
    for (let i = 0; i < arr.length; i++) {
      let fn = arr[i];
      value = fn(value);
    }
    return value;
  };
}
function compose(...args) {
  return function (value) {
    let arr = [...args];
    for (let i = arr.length - 1; i >= 0; i--) {
      let fn = arr[i];
      value = fn(value);
    }
    return value;
  };
}
