let weakmap = new WeakMap();
let map = new Map();
let obj = {
  name: "Madhav",
  age: 23,
};
map.set(obj, true);
weakmap.set(obj, true);
console.log(weakmap);
console.log(map);
// console.log(map.has(obj));
obj = null;
console.log(weakmap);
console.log(map);
// console.log(map.has(obj));
