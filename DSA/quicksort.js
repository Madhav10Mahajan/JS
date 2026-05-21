let partition = (arr, start, end) => {
  let num = arr[start];
  let count = 0;
  for (let i = start + 1; i <= end; i++) {
    if (arr[i] <= num) {
      count++;
    }
  }
  let index = start+count;
  let temp = arr[start];
  arr[start] = arr[index];
  arr[index] = temp;
  while (start < index && end > index) {
    if (arr[start] <= arr[index]) {
      start++;
    } else if (arr[end] >= arr[index]) {
      end--;
    } else if (arr[start] > arr[index] && arr[end] < arr[index]) {
      let temp = arr[start];
      arr[start] = arr[end];
      arr[end] = temp;
      start++;
      end--;
    }
  }
  console.log(arr);
  return index;
};
const helper = (arr, start, end) => {
  if (start >= end) {
    return;
  }
  let c = partition(arr, start, end);
  helper(arr, start, c - 1);
  helper(arr, c + 1, end);
};
const quickSort = (arr) => {
  let n = arr.length;
  helper(arr, 0, n - 1);
  return arr;
};
let arr = [5, 4, 3, 2, 1, 0];
console.log(quickSort(arr));
