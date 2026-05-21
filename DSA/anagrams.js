const helper = (strs) => {
  let map = new Map();
  let n = strs.length;
  for (let i = 0; i < n; i++) {
    let temp = strs[i];
    temp=temp.split('').sort().join('');
    console.log(temp);
    if (map.has(temp)) {
      let v = map.get(temp);
      v.push(strs[i]);
      map.set(temp, v);
    } else {
      let v = [];
      v.push(strs[i]);
      map.set(temp, v);
    }
  }
  let ans = [];
  for (let [key, value] of map) {
    ans.push(value);
  }
  return ans;
};
console.log(helper(["abc","bca","cab","xyz","zyx"]))
let arr=[3,2,21,1,2,20]
arr.sort((a,b)=>a-b)
console.log(arr);
