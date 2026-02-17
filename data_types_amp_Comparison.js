//Task 9.1: Create examples demonstrating type coercion in JavaScript (at least 5 examples).

console.log("5" + 5); //55 emplicitly js will convert next number value into string and then concatination will perform.

console.log(true + 1); //2 here emplicitly js will convert boolean to number value like Number(true)-->1

console.log(null + 1); //1-->1 here emplicitly js will convert null to number value like Number(null)-->0.

console.log({} + []); // "[object object]" ,here both are non primitive data type,execution will start from left to right,so,first will see {} js will use {}.valueOf-->{} again it's a non primitive then js will use {}.toString-->"[object object]" then smae thing will do for [].toString-->"",so [object object]+""-->"[object object]"

//====================================================================================================
/*
Task 9.2: Write a function that checks the data type of a variable and returns appropriate
message for all primitive and reference types.
*/

function checkDataType(para) {
  // 1. Handle 'null' immediately (because typeof null === 'object' is a bug)
  if (para === null) return "null";

  // 2. Handle Arrays specifically (since they are also objects)
  if (Array.isArray(para)) return "array (non-primitive)";

  // 3. Get the base type using 'typeof'
  const type = typeof para;

  // 4. Return message based on type
  if (type !== "object") {
    return `${type} type`; // Handles string, number, boolean, undefined, symbol, function
  }

  return "object (non-primitive)";
}

// Test cases
console.log(checkDataType("hello")); // string type
console.log(checkDataType(123)); // number type
console.log(checkDataType(null)); // null
console.log(checkDataType([])); // array (non-primitive)
console.log(checkDataType({})); // object (non-primitive)

//============================================================================
//Task 9.3: Demonstrate the difference between == and === with 10 different examples.

console.log("10" == 10); //  true  (String "10" converts to Number 10)
console.log("10" === 10); // false (String vs Number)

console.log(true == 1); //  true  (Boolean true converts to Number 1)
console.log(true === 1); //  false (Boolean vs Number - DIFFERENT TYPES)

console.log("" == 0); //  true  (String "" converts to Number 0)
console.log("" === 0); //  false (String vs Number)

console.log([] == ""); //  true  ([].toString() becomes "", then "" == "")
console.log([] === ""); //  false (Object vs String)
console.log(0 == false); //  true  (Boolean false converts to Number 0)
console.log(0 === false); //  false (Number vs Boolean)
//================================================================================================
//Task 9.4: Create a function that identifies truthy and falsy values from an array.

function truthy_falsy(arr) {
  let truthyVal = [];
  let falsyVal = [];
  for (let i = 0; i < arr.length; i++) {
    if (!arr[i]) {
      falsyVal.push(arr[i]);
    } else {
      truthyVal.push(arr[i]);
    }
  }
  return {
    truthyVal,
    falsyVal,
  };
}
const test = [0, "hello", false, 42, "", null, undefined];
console.log(truthy_falsy(test));
