// Currying in javascript transforms a function with multiple arguments into a nested series of functions, each taking a single argument.

// Advantages: 'Reusability', 'Modularity', 'Specialization'.

// Example:
//Regular multiply
function multiply(a, b) {
  return a * b;
}
function createMultiplier(a) {
  return function (b) {
    return a * b;
  };
}
let double = createMultiplier(2);
let triple = createMultiplier(3);
console.log(double(4)); //8
console.log(triple(3)); //9

console.log(createMultiplier(3)(10)) 