const union = (nums1, nums2) => {
  let s = new Set();
  for (let i = 0; i < nums1.length; i++) {
    s.add(nums1[i]);
  }
  for (let i = 0; i < nums2.length; i++) {
    s.add(nums2[i]);
  }
  let ans = [];
  s.forEach((value) => ans.push(value));
  return ans.sort((a,b)=>a-b);
};
let nums1 = [1, 2, 3, 42, 21, 1, 23];
let nums2 = [2, 3, 43, 5, 312, 1, 0];
console.log(union(nums1, nums2));