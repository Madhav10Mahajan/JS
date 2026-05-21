let n = 1256;
function countDigits(num) {
  let count = 0;
  while (num != 0) {
    num = Math.floor(num / 10);
    count++;
  }
  return count;
}

let res = countDigits(n);
console.log(res);
