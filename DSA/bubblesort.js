const bubblesort = (arr) => {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
};

let arr = [13, 2, 1, 2, 4, 5, 43, 23,-1 ,0,4,3,22,1,1,2,32,4,4,2,21,1,2,3,321, 1];
console.log(bubblesort(arr));
