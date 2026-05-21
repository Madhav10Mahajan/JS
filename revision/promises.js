// promise is an object which represent eventual completetion/failure of an asynchronous task
// basically used fo asynchronous code in js like making api calls
// js is single threaded synchronous language i.e it executes one task at a time and executes code line by line
// we make use of promise/async await to perform aynchronous tasks without blocking the main thread
// there is something called web workers which are also used for parallelism/multithreading in js
// they dont interact directly with the dom and are used to perform expensive and long cpu intensive tasks without blocking the main thread
// the communicate with the main thread using messages like post message and onmessage to send and recieve messages respectively

// sync

console.log("1");

setTimeout(() => {
  console.log("madhav mahajan");
}, 1000); // execute after a delay of 2s

console.log("2");
console.log("3");

// js executes all the sync code first then settimeout this a concept of event loop
// sync code first then async code (in async promises priority > settimeout/ microtask queue> microtask queue)

// we shifted to promises from callbacks coz the code was not at all readable in callbacks in case of nesting and inversion of control/pyramid of doom in callbacks
// this called callback hell

let promise = new Promise(function (resolve, reject) {
  setTimeout(() => {
    const result = false;
    if (result) {
      resolve("hello");
    } else {
      reject("bye");
    }
  }, 100);
});

console.log(promise);
promise
  .then((res) => {
    console.log(res);
  })
  .catch((error) => {
    console.log(error);
  });

function addToCart(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(item + " has been added to cart");
    }, 2000);
  });
}
function makePayment(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Payment for " + item + " has been successful");
    }, 3000);
  });
}
function notifyDriver(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(item + " has is ready for delivery");
    }, 1000);
  });
}
function notifyUser(item) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(item + " has been dispatched");
    }, 1000);
  });
}

const item = "shoes";
// addToCart(item)
//   .then((res) => {
//     console.log(res);
//     return makePayment(item);
//   })
//   .then((res) => {
//     console.log(res);
//     return notifyDriver(item);
//   })
//   .then((res) => {
//     console.log(res);
//     return notifyUser(item);
//   })
//   .then((res) => {
//     console.log(res);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// promise.all [p1,p2,p3] response of all fulffilled promises or error of that rejected promise
// promise.allSettled [p1,p2,p3] response of each promise either success or failure
// promise.race [p1,p2,p3] returns the result of the first settled promise success/failure
// promise.any [p1,p2,p3] returns the result of the the first settled fulffiled promise or aggregate error array
console.log(
  Promise.all([
    addToCart("shoes"),
    makePayment("shoes"),
    notifyDriver("shoes"),
    notifyUser("shoes"),
  ]),
);
//   .then(() => {})
//   .catch(() => {});

// async await is a syntatic sugar over promises to make the code more readable

const fetchAllPromises = async () => {
  try {
    let res = await addToCart(item);
    console.log(res);
    res = await makePayment(item);
  } catch (err) {
    console.log(err);
  } finally {
    console.log("all promises execution has been completed");
  }
};

console.log("start");
let promise1 = new Promise((resolve, reject) => {
  // when we are creating a promise js will search for all the synchronous code isnide it and execute it then look for async code
  console.log(1);
  resolve(2);
});
promise1.then((res) => {
  console.log(res);
});
console.log("end");

function customPromise(executor) {
  let onResolve,
    onReject,
    value,
    isCalled = false,
    isFullfilled = false,
    isRejected = false;

  let resolve = function (val) {
    isFullfilled = true;
    value = val;
    if (typeof onResolve == "function") {
      isCalled = true;
      onResolve(val);
    }
    return;
  };
  let reject = function (val) {
    value = val;
    isRejected = false;
    if (typeof onReject == "function") {
      isCalled = true;
      onReject(val);
    }
    return;
  };
  this.then = function (callback) {
    onResolve = callback;
    if (isFullfilled && !isCalled) {
      isCalled = true;
      onResolve(value);
    }
    return this;
  };

  this.catch = function (callback) {
    onReject = callback;
    if (isRejected && !isCalled) {
      isCalled = true;
      onReject(value);
    }
    return this;
  };

  try {
    executor(resolve, reject);
  } catch (error) {
    reject(error);
  }
}
let pr = new customPromise((resolve, reject) => {
  setTimeout(() => {
    resolve("hello madhav");
  }, 2000);
});

pr.then((res) => {
  console.log(res);
}).catch((err) => {
  console.log(err);
});

Promise.myAll = function (promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return new Error(promises + "is not an iterable");
    }
    let results = [];
    if (promises.length == 0) {
      resolve(results);
      return;
    }
    let completed = 0;
    for (let i = 0; i < promises.length; i++) {
      let pr = promises[i];
      Promise.resolve(pr)
        .then((res) => {
          results[i] = res;
          completed++;
          if (completed >= promises.length) {
            resolve(results);
          }
        })
        .catch((err) => {
          reject(err);
        });
    }
  });
};

// revising concepts
Promise.myAll = function (promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return new Error("this is not an iterable");
    }
    let results = [];
    if (promises.length == 0) {
      resolve(results);
      return;
    }
    let completed = 0;
    for (let i = 0; i < promises.length; i++) {
      let promise = promises[i];
      Promise.resolve(promise)
        .then((res) => {
          results.push(res);
          completed++;
          if (completed >= promises.length) {
            resolve(results);
          }
        })
        .catch((err) => reject(err));
    }
  });
};
Promise.myAllSettled = function (promises) {
  return new Promise((resolve, reject) => {
    if (!Array.isArray(promises)) {
      return reject(new Error("this is not an iterable"));
    }
    let results = [];
    if (promises.length == 0) {
      return resolve(results);
    }
    let completed = 0;
    for (let i = 0; i < promises.length; i++) {
      let pr = promises[i];
      Promise.resolve(pr)
        .then((res) => {
          results[i]=res;
        })
        .catch((err) => {
          results[i]=err;
        })
        .finally(() => {
          completed++;
          if (completed >= promises.length) {
            resolve(results);
          }
        });
    }
  });
};
