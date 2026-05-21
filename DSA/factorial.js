const factorial = (n) => {
  if (n == 0 || n == 1) {
    return 1;
  }
  return n * factorial(n - 1);
};

console.log(factorial(4));

const sumofArray = (i, arr) => {
  if (i >= arr.length) {
    return 0;
  }
  return arr[i] + sumofArray(i + 1, arr);
};

console.log(sumofArray(0, [1, 2, 3, 5, 4, 3, 2, 2, 24]));

const productOfArray = (i, arr) => {
  if (i >= arr.length) {
    return 1;
  }

  return arr[i] * productOfArray(i + 1, arr);
};
console.log(productOfArray(0, [1, 2, 3]));

const fibo = (n) => {
  if (n == 0) {
    return 0;
  } else if (n == 1) {
    return 1;
  }
  return fibo(n - 1) + fibo(n - 2);
};

console.log(fibo(4));
