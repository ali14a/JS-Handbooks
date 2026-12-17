function factorial(num) {
  if (num === 0 || num === 1) {
    return 1;
  }
  let fact = num;
  while (num > 1) {
    fact = fact * (num - 1);
    num = num - 1;
  }
  return fact;
  // return num * factorial(num - 1);
}

console.log(factorial(4));
