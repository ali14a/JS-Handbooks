function calculateAvg(arr) {
  let total = arr.reduce((acc, curr) => acc + curr, 0);
  return total / arr.length;
}
console.log(calculateAvg([5, 10, 2, 8]));
