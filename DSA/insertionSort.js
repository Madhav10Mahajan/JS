const insertionSort = (arr) => {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = i; j >= 1; j--) {
      if (arr[j] >= arr[j - 1]) {
        break;
      } else {
        let temp = arr[j];
        arr[j] = arr[j - 1];
        arr[j - 1] = temp;
      }
    }
  }
  return arr;
};
let arr = [5, 4, 3, 2, 1,-4,5,5,3,2,21,0,3];
console.log(insertionSort(arr));
