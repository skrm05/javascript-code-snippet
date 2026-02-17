/*
Task 4.1: Create a higher-order function repeat(n, action) that takes a number and a
callback function, and executes the callback n times[web:48].
*/

function repeat(n, action) {
  while (n > 0) {
    action();
    n--;
  }
}

repeat(5, () => {
  console.log("cb execute");
});
//===========================================================================================================
/*
Task 4.2: Create a higher-order function filterArray(arr, condition) where
condition is a callback function that returns true/false.
*/

function filterArray(arr, condition) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    let ret = condition(arr[i], i, arr);
    if (ret) {
      res[res.length] = arr[i];
    }
  }
  return res;
}

function cb(e, i, a) {
  if (e % 2 === 0) return true;
  return false;
}

let a = [1, 2, 3, 4, 5, 6];

console.log(filterArray(a, cb));

//=================================================================================
/*
Task 4.3: Create a function multiplyBy(factor) that returns another function which
multiplies its argument by the factor (function returning function).
*/
function multiplyBy(factor) {
  return (args) => {
    return args * factor;
  };
}

let ret = multiplyBy(5);

console.log(ret(10));
//=====================================================================================
/*
Task 4.4: Create a higher-order function operate(a, b, operation) where operation is
a callback that performs different math operations.
*/
function operate(a, b, operation) {
  let res = operation(a, b);
  return res;
}

function sum(x, y) {
  return x + y;
}
function subtract(x, y) {
  return x - y;
}
function multiply(x, y) {
  return x * y;
}
function divide(x, y) {
  return x / y;
}

console.log(operate(20, 10, multiply));

//===============================================================================================
/*
Task 4.5: Implement a custom forEach function that takes an array and a callback function.
*/
function myForEach(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    cb(arr[i], i, arr);
  }
}
let arr = [1, 2, 3, 4, 5];
myForEach(arr, (e, i, a) => {
  console.log(e);
});

//=================================END=================================================================
