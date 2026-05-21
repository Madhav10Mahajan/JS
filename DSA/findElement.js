let x = 14;
let arr = [1, 2, 3, 4, 5, 5];
arr.splice(0,1);
console.log(arr);
arr.splice(1,0,56)
console.log(arr);
const findElement=(arr)=> {
  let found = false;
  // for (let i = 0; i < arr.length; i++) {
  //   if (arr[i] === x) {
  //     found = true;
  //     break;
  //   }
  // }
  // arr.forEach((item)=> item===x? found=true:'')
  arr.map((item, index) => {
    if (item === x) {
      found = true;
    }
  });
  console.log(found);
}

findElement(arr);
