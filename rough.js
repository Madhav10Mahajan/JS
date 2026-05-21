const getMaxAvg = (arr) => {
  let map = new Map();
  for (let i = 0; i < arr.length; i++) {
    let name = arr[i].name;
    let marks = parseInt(arr[i].marks);
    if (map.has(name)) {
      let obj = map.get(name);
      obj.marks = obj.marks + marks;
      obj.count = obj.count + 1;
      map.set(name, obj);
    } else {
      let obj = {
        marks: marks,
        count: 1,
      };
      map.set(name, obj);
    }
  }
  let maxi = -1e9;
  let student = "";
  for (let [key, value] of map) {
    let obj = value;
    let avg = Math.floor(obj.marks / obj.count);
    if (avg > maxi) {
      maxi = avg;
      student = key;
    }
  }
  return { student, maxi };
};

let ans = getMaxAvg([
  { name: "Bob", marks: '43' },
  { name: "Jessica", marks: '34' },
  { name: "Bob", marks: '32' },
  { name: "Mike", marks: '90' },
  { name: "Jessica", marks: '22' },
]);
console.log(ans.student);
