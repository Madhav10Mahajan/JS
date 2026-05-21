let ourmap = new Map();
ourmap.set("name", "madhav");
ourmap.set("age", 23);
ourmap.set("country", "India");
console.log(ourmap);
ourmap.delete("name");
console.log(ourmap);
console.log(ourmap.get("age"));
console.log(ourmap.has("country"));

ourmap.forEach((value, key) => {
  console.log(key,value);
});
