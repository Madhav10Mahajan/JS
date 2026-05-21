// function multiply(x, y) {
//   return x * y;
// }

// let multiplyBy2 = multiply.bind(this, 2);
// console.log(multiplyBy2(3));

let multiply = function (x) {
  function inner(y) {
    return x * y;
  }
  return inner;
};

let multiplyBy3 = multiply(3);
console.log(multiplyBy3(3));
