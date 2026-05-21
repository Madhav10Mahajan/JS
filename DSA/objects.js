// let obj = {
//   name: "madhav",
//   age: 18,
//   country: {
//     city: "delhi",
//   },
//   printName: () => {
//     return function () {
//       console.log(this);
//     };
//   },
//   printName2: function () {
//     console.log(this);
//   },
// };
// obj.printName()();
// obj.printName2();
// console.log(obj.hasOwnProperty("pizza"));
// let obj2 = obj;
// console.log(obj2 == obj);
// let obj2 = { ...obj };
// obj2.name = "kashan";
// obj2.country.city = "nepal";
// console.log(obj);
// console.log(obj2);

const countPlayer = (obj) => {
  let ans = 0;
  for (let key in obj) {
    if (key === "name") {
      ans = ans + obj[key].length;
    } else if (key === "next") {
      ans = ans + countPlayer(obj.next);
    }
  }
  return ans;
};

let obj = {
  name: [1, 2, 3, 4],
  next: {
    name: [1, 2, 3],
    next: {
      name: [1,2,3,4,5,6],
      next: {
        name: [1, 2, 2],
      },
    },
  },
};
console.log(countPlayer(obj));
let s="";
s=s+'a';
console.log(s);
