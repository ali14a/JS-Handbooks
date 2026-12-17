function isPrime(num) {
  for (let i = 2; i <= num / 2; i++) {
    if (num % i === 0) {
      console.log(num, i);
      return false;
    }
  }
  return true;
}

console.log("🚀 ~ isPrime ~ isPrime:", isPrime(67));
