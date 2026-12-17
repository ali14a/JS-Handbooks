// function printFibonacci(n) {
//   let fibonacciSeq = [0, 1];
//   for (let i = 2; i < n; i++) {
//     fibonacciSeq.push(fibonacciSeq[i - 1] + fibonacciSeq[i - 2]);
//   }
//   console.log(fibonacciSeq, "fibonacciSeq");
// }

// printFibonacci(8);
function printFibonacci(n) { //print the fibonacci sequence up to the nth term
  let a = 0, b = 1, c;
  for (let i = 2; i < n; i++) {
    c = a + b;
    a = b;
    b = c;
    console.log(c, "c");
  } return c; //return the last value of the fibonacci sequence
  } //print the fibonacci sequence up to the nth term using recursion
  function printFibonacciRecursion(n) {
    if (n <= 1) {
      return n;
    }
    return printFibonacciRecursion(n - 1) + printFibonacciRecursion(n - 2);
  } //print the fibonacci sequence up to the nth term using recursion
console.log(printFibonacci                (8), "printFibonacciRecursion");