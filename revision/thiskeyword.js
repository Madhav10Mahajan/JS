// this keyword holds the refrence to the current object
// everything in js is an object even functions are objects
// this keyword behaves differently in different scenarios

console.log(this); // global object/window object

let calculator = {
  read: function () {
    this.a = prompt("enter the value of the first number");
    this.b = prompt("enter the value of the second number");
  },
  sum: function () {
    return this.a + this.b;
  },
  mul: function () {
    return this.a * this.b;
  },
};
// calculator.read();
// console.log(calculator.sum());
// console.log(calculator.mul());

let calc = {
  value: 0,
  add: function (num) {
    this.value = this.value + num;
    return this;
  },
  mul: function (num) {
    this.value = this.value * num;
    return this;
  },
  sub: function (num) {
    this.value = this.value - num;
    return this;
  },
  divide: function (num) {
    this.value = this.value / num;
    return this;
  },
};
const result = calc.add(10).mul(2).divide(4).sub(3).value;
console.log(result);
