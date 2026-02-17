/*
Task 6.1: Create an object student with properties: name, age, course, and a method
getDetails() that returns student information.
*/

const student = {
  name: "Sanjay",
  age: 25,
  course: "MERN Stack",
  getDetails: function () {
    return `name=> ${this.name}, age=> ${this.age} and course=> ${this.course}`;
  },
};

console.log(student.getDetails());
//========================================================================================
/*
Task 6.2: Write a function that performs deep cloning of an object (handle nested objects).
*/

function deepClone(obj) {
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  const copy = Array.isArray(obj) ? [] : {};
  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      copy[key] = deepClone(obj[key]);
    }
  }
  return copy;
}

let obj = {
  name: "sk",
  age: 25,
  familyDetails: { fatherDetail: { fname: "xyz" } },
};

// let newObj = { ...obj, add: { ...obj.add } };
// newObj.add.pin = 560010;
// console.log(newObj);
let res = deepClone(obj);
// res.pin = 560010;
// console.log(obj);
console.log(res);

//====================================================================================
/*
Task 6.3: Create an object with computed property names based on user input.
*/

function user(key, value) {
  return {
    [key]: value,
  };
}

const user1 = new user("name", "Sk");
console.log(user1);

//===================================================================================================
/*
Task 6.4: Write code to demonstrate the difference between shallow copy and deep copy
using an object with nested properties.
*/

const studentDetails = {
  sname: "Rahul",
  age: 23,
  add: {
    state: "Karnatka",
    city: "Bengaluru",
  },
};
console.log(studentDetails);
//Shallow copy
//let shallowCopy = { ...studentDetails };
//shallowCopy.add.pincode = 560016; //This property will add in both studentDetails and shallowCopy,because nested object will points same refrence,this is known as shallow copy.
// console.log(shallowCopy);
// console.log(studentDetails);

//Deep copy
//let deepCopy = { ...studentDetails, add: { ...obj.add } };//Menual ways ,it will when object structure will change

//deepCopy.add.pincode = 560016; //It won't effect the original object because both are pointing to different refrence
//or
//deepCopy = JSON.stringify(studentDetails);//it is a smart ways,but fail when object is contain undefined and function
//deepCopy = JSON.parse(deepCopy);
//console.log(deepCopy);

let m = structuredClone(studentDetails); //Modern ways to make deep copy,fast and handle edge cases.
m.add.pin = 560018;
console.log(m);
//=============================================================================================================
/*
Task 6.5: Use Object.keys(), Object.values(), and Object.entries() to iterate through an object
and display its contents.
*/

const student1 = {
  sname: "Rahul",
  age: 23,
  add: {
    state: "Karnatka",
    city: "Bengaluru",
  },
};

let allKeys = Object.keys(student1);
console.log(allKeys); //It print all keys in an array of student1 object.

let allValues = Object.values(student1);
console.log(allValues); //It will print all values in array(not nested object value).

let entries = Object.entries(student1); //It will return array array for each key-value of an object.

console.log(entries);

//======================================END=====================================================================
