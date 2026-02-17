//Task 2.1: Predict and explain the output of the following code:-

console.log(a); //output:-Undefined;because of hoisting,before code execution js will send variable declearation to top of their scope and assign value Undefined.
var a = 10;
console.log(a); //output:-10; because we are accessing value after assignment 10.

//-----------------------------------------------------------------------------

console.log(b); //output:-Refrence-Error; because we decleared b variable using let keyword,it will also hoisted but it will be in TDZ(Temproral Dead Zone)[TDZ is time period between entring the scope and actual value assign to a veriable,it mostly hppen with let and const keyword.]
let b = 20;
console.log(b); //output:-20;because we are accessing a veriable after assignment.

//------------------------------------------------------------------------------------------------------------------
//Task 2.2: Create a function that demonstrates the difference between var, let, and const in loops.

function diff() {
  var v = "Hii";
  console.log(v); //Hii

  {
    console.log(v); //Hii
    let greet = "Good Morning";
    console.log(greet); //Good Morning
    greet = "Good Evening"; //Re-assignment
    console.log(greet); //Good Evening
    //let greet="Everyone"//It will throw Error because we can't re-declear variable ,which create with let and const keyword.
  }
  console.log(greet); //it will throw Refrence Error,because let has block scope,out side of  that block we can't access.
  {
    const e = "Bye";
    console.log(e); //Bye
    e = "Hello"; //it throw error, because we can't re-assign variable,which are create with const keyword.
    console.log(e);
  }
  console.log(e); //it throw error, because we can't access variable,which are create with let and const keyword,let and const have block scope.
}
console.log(v); //It will throw Refrence Error,because var is a function scope.
console.log(greet); ////It will throw Refrence Error,because le is a block scope.
console.log(e); ////It will throw Refrence Error,because const is a block scope.

//=====================================================================================================
//Task 2.3: Write code that demonstrates Temporal Dead Zone with let and const.

console.log(str); //it will throw Refrence Error,because it is in tdz
let str = "javascript";
console.log(str2); //it will throw Refrence Error,because it is in tdz
const str2 = "react.js";
//=====================================END========================================================================
