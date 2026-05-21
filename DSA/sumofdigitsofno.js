let num = 1287;
let sum = 0;
while (num > 0) {
  let rem = Math.floor(num % 10);
  num = Math.floor(num / 10);
  sum = sum + rem;
}
console.log(sum);
