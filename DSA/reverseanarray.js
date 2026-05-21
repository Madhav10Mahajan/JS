const reverseArray = (arr) => {
  let start = 0;
  let end = arr.length - 1;
  while (start <= end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;
    start++;
    end--;
  }
};
let arr = [1, 2, 3, 4, 5];
// reverseArray(arr);
arr.reverse();
console.log(arr);
