// [ ] Write 3 examples showing: var vs let vs const
// [ ] Write 2 examples showing TDZ (Temporal Dead Zone) behavior
// [ ] Write 5 "what will this output?" questions and solve them

// examples showing: var vs let vs const
var hoistedVar = true
let hoistedLet = false
const hoistedConst = false

console.log(hoistedVar, hoistedLet, hoistedConst) // true, false, false

var hoistedVar = false // var can be redeclared
// let hoistedLet = false // not allowed, results in error
// const hoistedConst = false // not allowed, results in error

hoistedVar = true // reassignment allowed,
hoistedLet = true // reassigment allowed.
// hoistedConst = true // reassingment not allowed, results in error halts the program.

function hoisted(){
    var hoistedVarInFunction = true
    if(true){
        let hoistedLetInBlock = true
        let hoistedConstInBlock =  true
        hoistedVarInFunction = false
    }
    // console.log(hoistedVarInFunction, hoistedLetInBlock, hoistedConstInBlock) // false, Reference Error, Reference Error halts the program
}
hoisted();

//examples showing TDZ (Temporal Dead Zone) behavior
console.log(variable) //undefined, var is hoisted and accessible
// console.log(sum) // Reference Error, sum is hoisted but in TDZ, halts the program
// console.log(PI) // Reference Error, PI is hoisted but in TDZ, halts the program
var variable="value"
let sum =10
const PI=3.14


// 5 "what will this output?" questions and solutions using comments
// 1. var hoisting


console.log(a); // undefined
var a = 5;
console.log(a); // 5
// 2. let TDZ


// console.log(b); // Reference Error, halts the program
let b = 5;
// 3. Scope: var vs let in a block


if (true) {
  var x = 1;
  let y = 2;
}
console.log(x); // 1
// console.log(y); // Reference Error, halts the program
// 4. Redeclaration


var n = 10;
var n = 20;
console.log(n); // 20
let m = 10;
// let m = 20;  // would this line be allowed? No redeclaration is not allowed using let
console.log(m); //10
// 5. Hoisting order mix


console.log(typeof foo); // undefined
console.log(typeof bar); // function
var foo = function () {
  return "foo";
};
function bar() {
  return "bar";
}
console.log(typeof foo); // function
console.log(typeof bar); // function


