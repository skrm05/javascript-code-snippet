/*
Task 7.1: Given an array of numbers [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]:
 Use map() to create a new array with each number squared
 Use filter() to get only even numbers
 Use reduce() to find the sum of all numbers
 Chain map(), filter(), and reduce() to get the sum of squares of even numbers
*/

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; //[2,4,6,8,10]=>[4,16,36,64,100]

// Use map() to create a new array with each number squared
let newArr = nums.map((n) => {
  return Math.pow(n, 2);
});
console.log(newArr);

// Use filter() to get only even numbers

let evenArr = nums.filter((n) => {
  if (n % 2 === 0) return n;
});
console.log(evenArr);

//Use reduce() to find the sum of all numbers

let sum = nums.reduce((acc, n) => {
  return acc + n;
}, 0);

console.log(sum);

//Chain map(), filter(), and reduce() to get the sum of squares of even numbers

let newSum = nums
  .filter((ele) => ele % 2 === 0)
  .map((ele) => Math.pow(ele, 2))
  .reduce((acc, ele) => acc + ele, 0);
console.log("newSum=> ", newSum);

//===================================================================================================

/*
Task 7.2: Given an array of objects:
const users = [
{ name: &quot;John&quot;, age: 25, salary: 50000 },
{ name: &quot;Jane&quot;, age: 30, salary: 60000 },
{ name: &quot;Bob&quot;, age: 35, salary: 55000 },
{ name: &quot;Alice&quot;, age: 28, salary: 65000 }
];
 Use map() to create an array of just names
 Use filter() to get users with age &gt; 28
 Use reduce() to calculate total salary
 Use reduce() to group users by age
*/

const users = [
  { name: "John", age: 25, salary: 50000 },
  { name: "Jane", age: 30, salary: 60000 },
  { name: "Bob", age: 35, salary: 55000 },
  { name: "Alice", age: 28, salary: 65000 },
];

//Use map() to create an array of just names

let nameArr = users.map((ele) => ele.name);

console.log(nameArr);

//Use filter() to get users with age>28.

let filteredUsers = users.filter((user) => user.age > 28);

console.log(filteredUsers);

//Use reduce() to calculate total salary

let totalSalary = users.reduce((acc, user) => acc + user.salary, 0);
console.log(totalSalary);

// Use reduce() to group users by age

let group_user_by_age = users.reduce((group, user) => {
  let age = user.age;
  if (!group[age]) {
    group[age] = [user];
  } else {
    group[age].push(user);
  }
  return group;
}, {});

console.log(group_user_by_age);

//====================================================================================

/*
Task 7.3: Write polyfills for map(), filter(), and reduce() methods.
*/

//polyfills for map()
Array.prototype.myMap = function (cb) {
  if (typeof cb !== "function") {
    throw new TypeError(`${cb} is not a function`);
  }
  let newArr = new Array(this.length); //It will not ignore <empty item>
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      newArr[i] = cb(this[i], i, this);
    }
  }
  return newArr;
};

let a = [1, , 3];

let na = a.map((ele) => ele * ele);
console.log("My Map=>", na);

//polyfills for filter()

Array.prototype.myFilter = function (cb) {
  if (typeof cb !== "function") {
    throw new TypeError(`${cb} is not a function`);
  }
  let newArr = [];
  for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      newArr[newArr.length] = this[i];
    }
  }
  return newArr;
};

let testArr = [2, 5, 7, 8, 9, 10];

let val = testArr.myFilter((ele) => ele % 2);
console.log(val);

//polyfills for reduce()

Array.prototype.myReduce = function (cb, initialValue) {
  if (typeof cb !== "function") {
    throw new TypeError(`${cb} is not a function`);
  }
  let accumulator = initialValue;
  let startIndex = 0;
  if (arguments.length < 2) {
    if (this.length === 0) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = this[0];
    startIndex = 1;
  }
  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      accumulator = cb(accumulator, this[i], i, this);
    }
  }

  return accumulator;
};

let testArr2 = [2, 5, , 8, 9, 10];

let r = testArr2.myReduce((acc, ele, i) => acc + ele, 0);
console.log(r);

//=============================================================================================
/*
Task 7.4: Given an array of students with marks, add 20 grace marks to students who scored
less than 60, then filter students with marks>60, and finally calculate the total marks using
method chaining.
*/

let marks = [50, 60, 80, 40, 30, 75];

let totalMark = marks
  .map((mark) => (mark < 60 ? mark + 20 : mark))
  .filter((mark) => mark > 60)
  .reduce((tmark, mark) => tmark + mark, 0);

console.log("Total mark is=> ", totalMark);

//============================================END======================================
