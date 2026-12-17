// A higher-order function (HOF) is a function that does at least one of the following:

// Takes another function as an argument, or

// Returns a function as its result.

function createAdder(number) {
  return function createAdder(value) {
    return number + value;
  };
}
let addFive = createAdder(5);
console.log(addFive(2));

function hof(name, callback) {
  return callback(name);
}
function sayHello(name) {
  return `Hello ${name}`;
}
let hello = hof("ali", sayHello);
console.log(hello);
