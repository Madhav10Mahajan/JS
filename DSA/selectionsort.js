const selectionSort = (arr) => {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    let mini = arr[i];
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] <mini) {
        mini = arr[j];
        minIndex = j;
      }
    }
    if (minIndex != i) {
      let temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
    }
  }
  return arr;
};
let arr=[5,4,3,2,1];
console.log(selectionSort(arr));
