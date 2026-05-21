const search = (arr, target) => {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
};

// console.log(search([1, 2, 3, 4, 5, 5], 4));

const helper = (arr, target, start, end) => {
  if (start > end) {
    return -1;
  }
  let mid = Math.floor((start + end) / 2);
  if (arr[mid] == target) {
    return mid;
  } else if (arr[mid] > target) {
    return helper(arr, target, start, mid - 1);
  } else {
    return helper(arr, target, mid + 1, end);
  }
};
const binarySearch = (arr, target) => {
  return helper(arr, target, 0, arr.length - 1);
};

console.log(binarySearch([1, 2, 3, 4, 5, 6], 1));
