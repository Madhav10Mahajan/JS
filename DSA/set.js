let set = new Set();
set.add(1);
set.add(2);
set.add(3);
set.add(5);
set.add(4);

console.log(set);
console.log(set.has(8));
console.log(set.has(5));
set.delete(5);
console.log(set.has(5));
// set.forEach((value)=>console.log(value));
for(let value of set.values()){
    console.log(value);
}
let obj={
    name:'Madhav',
    age: 23,
}
for(let key in obj){
    console.log(key+ ': '+  obj[key]);
}
console.log(set.size);