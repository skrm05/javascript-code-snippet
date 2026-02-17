/*
Task 5.1: Create a function processArray(arr, callback) that processes each element
using the callback function[web:52].
*/

function processArray(arr, callback) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let val = callback(arr[i], i, arr);
    result[result.length] = val;
  }
  return result;
}

let arr = [1, 2, 3, 4, 5];

console.log(processArray(arr, (e) => e + 1));
//====================================================================================================
/*
Task 5.2: Create a function calculator(a, b, operationCallback) where operations
(add, subtract, multiply, divide) are passed as callbacks.
*/

function calculator(a, b, operationCallback) {
  let result = operationCallback(a, b);
  return result;
}

function sum(x, y) {
  return x + y;
}
function subtract(x, y) {
  return y - x;
}
function multiply(x, y) {
  return x * y;
}
function divide(x, y) {
  return y / x;
}

console.log(calculator(2, 6, divide));

//============================================================================
/*
Task 5.3: Simulate asynchronous behavior: Create fetchData(callback) that uses
setTimeout to mimic API call and executes callback with data after 2 seconds.
*/

function fetchData(callback) {
  console.log("Data fetching..........");
  setTimeout(() => {
    callback();
  }, 2000);
}

function cb() {
  console.log("Data fetched");
}
fetchData(cb);
//===============================================================================
/*
Task 5.4: Create downloadFile(filename, onSuccess, onError) that randomly
succeeds or fails and calls appropriate callback.
*/

function downloadFile(filename, onSuccess, onError) {
  console.log(`${filename} start downloading...`);
  setTimeout(() => {
    const val = Math.random();
    if (val > 0.5) {
      onSuccess(`${filename} is downloaded succefull`);
    } else {
      onError(`${filename} download failed`);
    }
  }, 2000);
}

function onSuccess(msg) {
  console.log(msg);
}
function onError(msg) {
  console.log(msg);
}
downloadFile("pdf", onSuccess, onError);

//==================================================================================================
/*
Task 5.5: Implement a custom sort function that accepts an array and a comparison
callback function.
*/

function mySort(arr, comparison) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (comparison(arr[i], arr[j]) > 0) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}

function comparison(x, y) {
  return x - y;
}

let a = [5, 2, 1, 3, 4];

console.log(mySort(arr, comparison));

//================================END==================================================
