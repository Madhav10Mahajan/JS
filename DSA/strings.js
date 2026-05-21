let s = "madhav";
let count = 0;
for (let i = 0; i < s.length; i++) {
  count++;
}
console.log("length of s is", count);

console.log(s.includes("t"));
console.log(s.includes("h"));
console.log(s.indexOf("m"));
console.log(s.indexOf("j"));

let t = "mhbiji";
console.log(s.localeCompare(t));
console.log(s.split(" ").join());
