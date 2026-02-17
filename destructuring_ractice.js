/*
Task 8.1: Destructure the following array and object:
const arr = [10, 20, 30, 40, 50];
const person = {
firstName: &quot;John&quot;,
lastName: &quot;Doe&quot;,
age: 30,
address: {
city: &quot;Bangalore&quot;,
state: &quot;Karnataka&quot;
}
};
 Extract first two elements from array and rest in another array
 Extract firstName, age, and city from person object
 Rename firstName to fName during destructuring
*/
const arr = [10, 20, 30, 40, 50];

//Extract first two elements from array and rest in another array
const [a, b, ...rest] = arr;
console.log(a, b);
console.log(rest);

//===========================================================================
//Extract firstName, age, and city from person object

const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30,
  address: {
    city: "Bangalore",
    state: "Karnataka",
  },
};
const { firstName, age, address: { city } = {} } = person;
console.log(`First name is ${firstName},age ${age},city ${city}`);
//============================================================================

//Rename firstName to fName during destructuring
const { firstName: fname } = person;
console.log(`Person's First name is ${fname}`);

//=========================================================================================
/*
Task 8.2: Write a function that accepts an object parameter and uses destructuring in the
function parameters itself.
*/

function printPersonDetails({
  firstName,
  age,
  address: { state = "N/A", city = "N/A" } = {},
} = {}) {
  console.log(
    `Person's fname is=> ${firstName}, age=> ${age}, state=> ${state}, city=> ${city}`,
  );
}
printPersonDetails();

//===============================================================================================

/*
Task 8.3: Swap two variables using array destructuring.
*/

let var1 = 10;
let var2 = 20;

[var1, var2] = [var2, var1];

console.log("var1=> ", var1);
console.log("var2=> ", var2);
