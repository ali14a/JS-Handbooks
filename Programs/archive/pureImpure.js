// A pure function is a function that always produces the same output for the same input.
// 1. Always produces the same output for the same input.
// 2. Does not cause any side effects (e.g., modifying external variables or state).

// Example of a pure function:
function add(a, b) {
  return a + b;
}
add(1, 2); //3
add(1, 2); //3

// Impure function are the function which generates different output for the same input each time it's called or whose output is also dependent on the external environment of the system.
// 1. Different output for the same input
// 2. can modify state
// 3. can have side-effects
//Example:
let total = 0;
function calculateTotal(value) {
  total += value;
  return total;
}
console.log(calculateTotal(3));
console.log(calculateTotal(3));
