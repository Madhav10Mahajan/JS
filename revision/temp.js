// let arr = [1, 2, 3];
// let newArr = arr.map((item, i, arr) => {
//   return item * 3;
// });
// console.log(newArr);
// Array.prototype.myMap = function (callback) {
//   let arr = this;
//   let ans = [];
//   for (let i = 0; i < arr.length; i++) {
//     let num = callback(arr[i], i, arr);
//     ans.push(num);
//   }
//   return ans;
// };
// let newArr2 = arr.myMap((item, i, arr) => {
//   return item * 3;
// });
// console.log(newArr2);
// console.log(
//   arr.filter((item, i, arr) => {
//     return item % 2 == 0;
//   }),
// );
// Array.prototype.myFilter = function (callback) {
//   let arr = this;
//   let ans = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (callback(arr[i], i, arr)) {
//       ans.push(arr[i]);
//     }
//   }
//   return ans;
// };
// console.log(
//   arr.myFilter((item, i, arr) => {
//     return item % 2 == 0;
//   }),
// );
// console.log(
//   arr.reduce((curr, acc) => {
//     return curr + acc;
//   }, 0),
// );
// Array.prototype.myReduce = function (callback, initialValue) {
//   let arr = this;
//   let res = initialValue;
//   let start = 0;
//   if (initialValue == null || initialValue == undefined) {
//     res = arr[0];
//     start = 1;
//   }
//   for (let i = start; i < arr.length; i++) {
//     res = callback(res, arr[i], i, arr);
//   }
//   return res;
// };
// console.log(
//   arr.myReduce((acc, curr) => {
//     return curr + acc;
//   }, 0),
// );

// // f(a,b) => f(a)(b)

// const multiply = function (a, b) {
//   return a * b;
// };

// const multiplyBy2 = function (a) {
//   return function (b) {
//     return;
//   };
// };

function swap(arr, index1, index2) {
  let temp = arr[index1];
  arr[index1] = arr[index2];
  arr[index2] = temp;
}
function sort012(arr) {
  let start = 0;
  let end = arr.length - 1;
  let mid = 0;
  while (mid <= end) {
    if (arr[mid] == 0) {
      swap(arr, start, mid);
      start++;
      mid++;
    } else if (arr[mid] == 1) {
      mid++;
    } else if (arr[mid] == 2) {
      swap(arr, mid, end);
      end--;
    }
  }
  return arr;
}
console.log(sort012([0, 1, 2, 2, 1, 1, 0, 0, 0, 1, 2]));

class PublisherSubscriber {
  constructor() {
    this.eventList = new Map();
  }

  subscribe = function (event, id, callback) {
    let temp = [];
    if (this.eventList.has(event)) {
      temp = this.eventList.get(event);
    }
    let obj = {
      id: id,
      cb: callback,
    };
    temp.push(obj);
    this.eventList.set(event, temp);
    console.log(`subscriber ${id} subscribed to event ${event}`);
  };

  publish = function (event, value) {
    if (!this.eventList.has(event)) {
      return;
    }
    let temp = this.eventList.get(event);
    for (let i = 0; i < temp.length; i++) {
      let cb = temp[i].cb;
      cb(value);
    }
  };

  unsubscribe = function (id, event) {
    if (!this.eventList.has(event)) {
      return;
    }
    let temp = this.eventList.get(event);
    temp = temp.filter((item) => item.id !== id);
    this.eventList.set(event, temp);
    console.log(`user with id ${id} unsubscribed to event ${event}`);
  };
}
let pubSub = new PublisherSubscriber();

pubSub.subscribe("video", 1, (value) => {
  console.log(`subscriber 1 received ${value}`);
});
pubSub.subscribe("video", 2, (value) => {
  console.log(`subscriber 2 received ${value}`);
});
pubSub.publish("video", "Gaming stream");
pubSub.unsubscribe(2, "video");
pubSub.publish("video", "Meme review");

const helper = function (obj, parent, ans) {
  for (let key in obj) {
    if (obj[key] == null || obj[key] == undefined) {
      let parent2 = parent + key;
      ans[parent2] = obj[key];
    } else if (Array.isArray(obj[key])) {
      for (let i = 0; i < obj[key].length; i++) {
        let parent2 = parent + key + "_" + i.toString() + "_";
        helper(obj[key][i], parent2, ans);
      }
    } else if (typeof obj[key] == "object") {
      let parent2 = parent + key + "_";
      helper(obj[key], parent2, ans);
    } else {
      let parent2 = parent + key;
      ans[parent2] = obj[key];
    }
  }
};
const flat = function (obj) {
  let ans = {};
  helper(obj, "", ans);
  return ans;
};
let ans = {};
function deepCopy(obj) {
  for (let key in obj) {
    if (obj[key] == null || obj[key] == undefined) {
      ans[key] = obj[key];
    } else if (Array.isArray(obj[key])) {
      let res = [];
      for (let i = 0; i < obj[key].length; i++) {
        res[i] = deepCopy(obj[key][i]);
      }
      ans[key] = res;
    } else if (typeof obj[key] == "object") {
      let res = {};
      res[key] = deepCopy(obj[key]);
    } else {
      ans[key] = obj[key];
    }
  }
  return ans;
}
console.log(
  deepCopy({
    a: 5,
    b: { c: { d: 8 } },
    g: [{ e: 4 }, { f: null }, { z: "madhav" }],
    y: { x: { w: undefined } },
  }),
);
// console.log(
//   flat({
//     a: 5,
//     b: { c: { d: 8 } },
//     g: [{ e: 4 }, { f: null }, { z: "madhav" }],
//     y: { x: { w: undefined } },
//   }),
// );
function deepCopy2(obj) {
  if (obj == null || obj == undefined) {
    return obj;
  } else if (Array.isArray(obj)) {
    let res = [];
    for (let i = 0; i < obj.length; i++) {
      res[i] = deepCopy2(obj[i]);
    }
  } else if (typeof obj == "object") {
    let res = {};
    for (let key in obj) {
      res[key] = deepCopy2(obj[key]);
    }
    return res;
  }
  return obj;
}
console.log(
  deepCopy2({
    a: 5,
    b: { c: { d: 8 } },
    g: [{ e: 4 }, { f: null }, { z: "madhav" }],
    y: { x: { w: undefined } },
  }),
);
