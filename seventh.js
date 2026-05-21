let arr=[1,2,2,4,4,5];

console.log(arr.reduce((acc,curr)=>{return acc+curr},0));
let double= function(item)
{
    return 2*item;
}
let triple=function (item){
    return 3*item;
}
let output=arr.map((item)=>2*item);
console.log(output);
console.log(arr);
output=arr.map(triple);
console.log(output);

let even=arr.filter((item)=>item%2==0);
console.log(even);
let odd=arr.filter((item)=>item%2!=0);
console.log(odd);