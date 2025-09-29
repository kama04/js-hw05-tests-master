// #1 
const counter = (function () {
  let count = 0;

  return function (n) {
    if (n !== undefined) count = n;
    return count++;
  };
})();

// #2 
const counterFactory = (function () {
  let count = 0;

  return {
    value(n) {
      if (n !== undefined) count = n;
      return count;
    },
    increment() {
      return ++count;
    },
    decrement() {
      return --count;
    }
  };
})();

// #3 
const myPrint = (a, b, res) => `${a}^${b}=${res}`;

const myPow = (a, b, callback) => {
  const pow = (x, n) => {
    if (n === 0) return 1;
    if (n > 0) return x * pow(x, n - 1);
    return 1 / pow(x, -n);
  };
  const result = pow(a, b);
  return callback(a, b, result);
};

// #4 -
const myMax = (arr) => Math.max.apply(null, arr);

// #5 
const myMul = (a, b) => a * b;
const myDouble = myMul.bind(null, 2);
const myTriple = myMul.bind(null, 3);

export { counter, counterFactory, myPow, myMax, myMul, myDouble, myTriple };
