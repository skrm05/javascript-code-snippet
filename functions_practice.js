/*Task 3.1: Create a function calculator that takes two numbers and an operation (add,
subtract, multiply, divide) and returns the result. Use default parameters.*/

function calculator(num1 = 20, num2 = 10, operation = "add") {
  if (operation === "add") {
    return num1 + num2;
  } else if (operation === "subtract") {
    return num1 - num2;
  } else if (operation === "multiply") {
    return num1 * num2;
  } else if (operation === "divide") {
    return num1 / num2;
  } else {
    return "Envalid input";
  }
}
console.log(calculator(30, 10, "divide"));

//====================================================================================================
/*Task 3.2: Write an arrow function that takes unlimited numbers as arguments using rest
parameters and returns their sum.*/
const sum = (...args) => {
  let res = 0;
  args.forEach((n) => {
    res += n;
  });
  return res;
};
console.log(sum(1, 2, 3, 4));

//=========================================================================================================
/*Task 3.3: Create an IIFE that declares private variables and returns an object with methods
to access them.*/

let res = (function () {
  let privateVar = "This a private variable";
  return {
    printVar: function () {
      return privateVar;
    },
  };
})();
console.log(res.printVar());

//==============================================================================================================
/*Task 3.4: Write a function that demonstrates the difference between function declaration
and function expression hoisting.*/
fnDec(); //It will actually call the fnDec,because function declaration is fully hoisted in js.
function fnDec() {
  console.log("This is a function declaration");
}

fnExp(); //It will throw Refrence Error,because function expression is depend on keyword,which are use for declare the the function exp.It will also hoisted but not fully,it will be in tdz.
let fnExp = function () {
  console.log("This is a function expression");
};

//===========================================END=================================================================
