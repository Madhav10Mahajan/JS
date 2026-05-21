const helper = (nums) => {
  let start = 0;
  let end = nums.length - 1;
  let index = -1;
  while (start <= end) {
    let mid = Math.floor((start + end) / 2);
    if(nums[mid]>=nums[end]){
        start=mid+1;
    }
    else if(nums[start]>=nums[mid]){
        index=mid;
        end=mid-1;
    }
  }
  return nums[index];
};
console.log(helper([]));
