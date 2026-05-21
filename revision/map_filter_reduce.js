// map filter and reduce

// map is used to create a new array from the existing one by applying a function to each of the elements of the original array

const nums = [1, 2, 3, 4];
let newnums = nums.map((item, i, nums) => {
  return item * 3 + i;
});

console.log(newnums);

// filter takes each element and checks a certain condition over it if it returns true then it pushes it in the new array else doesnt

newnums = nums.filter((item, i, nums) => {
  return item % 2 == 0;
});
console.log(newnums);

// reduce takes the entire original array applies the callback function to it and returns a single variable
// it takes 2 things the callback function and one initial value (if initial value isnt provided then the initial is set to the first element of the array)

let newvalue = nums.reduce((acc, curr) => {
  return curr + acc;
}, 0);

console.log(newvalue);

// polyfill of map

Array.prototype.myMap = function (callback) {
  let arr = this;
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let num = callback(arr[i], i, arr);
    result.push(num);
  }
  return result;
};
console.log(
  nums.myMap((item, i, nums) => {
    return item * 2;
  }),
);

Array.prototype.myFilter = function (callback) {
  let result = [];
  let arr = this;
  for (let i = 0; i < arr.length; i++) {
    if (callback(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
};
console.log(
  nums.myFilter((item, i, nums) => {
    return item % 2 == 0;
  }),
);

Array.prototype.myReduce = function (callback, initialValue) {
  let arr = this;
  let start = 0;
  let acc = 0;
  if (initialValue == null || initialValue == undefined) {
    acc = arr[0];
    start = 1;
  }
  for (let i = start; i < arr.length; i++) {
    acc = callback(acc, arr[i], i, arr);
  }
  return acc;
};

console.log(
  nums.myReduce((acc, curr) => {
    return acc + curr;
  }, 0),
);

let students = [
  { name: "Rahul", rollNumber: 21, marks: 80 },
  { name: "Anjali", rollNumber: 20, marks: 49 },
  { name: "Mohan", rollNumber: 30, marks: 90 },
  { name: "Rohit", rollNumber: 34, marks: 100 },
];

let ans = [];
ans = students
  .filter((student, i, students) => {
    return student.marks < 60;
  })
  .map((student, i, students) => {
    return student.marks + 20;
  })
  .filter((item) => {
    return item > 60;
  })
  .reduce((acc, curr) => curr + acc, 0);

// ans = students.map((student, i, students) => {
//   return student.name.toUpperCase();
// });
// for (let i = 0; i < students.length; i++) {
//   let student = students[i];
//   ans.push(student.name.toUpperCase());
// }
console.log(ans);

// let num = students.reduce((acc, curr, i, students) => {
//   return acc + curr.marks;
// }, 0);
// console.log(num);

