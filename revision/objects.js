let obj = {
  name: "madhav",
  age: 23,
};

console.log(obj);
delete obj.name;
console.log(obj);

// delete keyword is only used when we want to delete a key from an object doesnt work on local variable

const func = (function (a) {
  delete a;
  return a;
})(6);
console.log(func);

let nums = {
  a: 100,
  b: 200,
  title: "my nums",
};
function multiplyBy2(nums) {
  let result = {};
  for (let key in nums) {
    if (typeof nums[key] == "number") {
      result[key] = 2 * nums[key];
    } else {
      result[key] = nums[key];
    }
  }
  return result;
}
console.log(multiplyBy2(nums));

// output of the following
const a = {};
const b = { key: "b" };
const c = { key: "c" };

a[b] = 123;
a[c] = 456;

// '[object Object]': 123
// '[object Object]': 456

console.log(a);
console.log(a[b]);

let user = {
  name: "piyush",
  age: 23,
};

let res = JSON.stringify(user);
console.log(res);
res = JSON.parse(res);
console.log(res);
// most common usecase for this local storage
// localStorage.setItem(key,JSON.stigify());
// let res=localStorage.getItem(key)
//res=JSON.parse(res);
console.log([..."madhav"]);

const user2 = { name: "madhav", age: 23 };
const admin = { admin: true, ...user2 };
console.log(admin);

// shallow copy vs deep copy

let x = {
  greeting: "hello",
};
let d = x;
x.greeting = "good night";
console.log(x);
console.log(d);

// this will always be false coz js compares objects by refrences not by values
console.log({ a: 1 } == { a: 1 });
// console.log({ a: 1 } === { a: 1 });

// how to create a deep copy

let obj1 = {
  name: "madhav",
  age: 23,
};
let obj2 = Object.assign({}, obj1);
console.log(obj2);
let obj3 = { ...obj1 };
let obj4 = JSON.parse(JSON.stringify(obj1));


