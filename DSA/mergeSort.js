const helper2 = (arr, start, mid, end) => {
  let nums1 = [];
  let nums2 = [];
  for (let i = start; i <= mid; i++) {
    nums1.push(arr[i]);
  }
  for (let i = mid + 1; i <= end; i++) {
    nums2.push(arr[i]);
  }
  let i = 0;
  let j = 0;
  let k = start;
  console.log(nums1, nums2);
  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] <= nums2[j]) {
      arr[k] = nums1[i];
      i++;
      k++;
    } else {
      arr[k] = nums2[j];
      j++;
      k++;
    }
  }
  while (i < nums1.length) {
    arr[k] = nums1[i];
    i++;
    k++;
  }
  while (j < nums2.length) {
    arr[k] = nums2[j];
    j++;
    k++;
  }
};
const mergeHelper = (arr, start, end) => {
  if (start >= end) {
    return;
  }
  let mid = Math.floor((start + end) / 2);
  mergeHelper(arr, start, mid);
  mergeHelper(arr, mid + 1, end);
  helper2(arr, start, mid, end);
};
const mergeSort = (arr) => {
  let start = 0;
  let end = arr.length - 1;
  mergeHelper(arr, start, end);
//   return arr; 
};

let arr = [5, 4, 3, 2, 1];
mergeSort(arr);
console.log(arr);
