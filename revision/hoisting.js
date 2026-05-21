// function abc() {
//   console.log(a, b, c); // reference error, reference error, undefined

//   let a = 10;
//   const b = 5;
//   var c = 9;
// }

// abc();

console.log(solve(2, 3)); // reference error

// for functions only statements/declarations are hoisted with defination but expressions and arrow functions arent hoisted

const solve = (a, b) => {
  return a + b;
};
