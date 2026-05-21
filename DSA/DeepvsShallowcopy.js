let arr = [1, 2, 3, 4];
// let temp = arr;
// temp.splice(0, 1);
let temp2 = [...arr];
arr.splice(0, 2);
console.log(arr, temp2);
let result = [...temp2, ...arr];
console.log(result);
result = temp2.concat(arr);
console.log(result);

const isArrEqual = (arr1, arr2) => {
  if (arr1.length !== arr2.length) {
    return false;
  }
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
};

let arr1 = [1, 2, 6, 4, 5];
let arr2 = [1, 2, 3, 4, 5];
console.log(isArrEqual(arr1, arr2));
arr.sort();
console.log(arr);
arr.sort((a, b) => b - a);
console.log(arr);
