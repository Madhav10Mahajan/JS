// let num = 212;
// function palindromeNo(num) {
//   let temp = num.toString();
//   let start = 0;
//   let end = temp.length - 1;
//   while (start <= end) {
//     if (temp[start] !== temp[end]) {
//       return false;
//     }
//     start++;
//     end--;
//   }
//   return true;
// }

// let res = palindromeNo(num);
// console.log(res);

let arr = [1, 2, 3, 5, 4, 5];
// console.log(arr);
// arr.push(6);
// console.log(arr);
// arr.unshift(0);
// console.log(arr);
// arr.shift();
// console.log(arr);

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i]);
}

arr.map((item, index) => console.log(item));

arr.forEach((item) => console.log(item));
