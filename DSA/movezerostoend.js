const moveZerosToEnd = (arr) => {
  let i = 0;
  let j = 1;
  while (i < arr.length && j < arr.length) {
    if (arr[i] == 0 && arr[j] != 0) {
      let temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
      i++;
    } else if (arr[i] != 0 && arr[j] != 0) {
      i++;
    } 
    j++;
  }
  return arr;
};
console.log(moveZerosToEnd([0, 0, 1, 2, 2, 20, 0, 1, 2, 3, 0]));
