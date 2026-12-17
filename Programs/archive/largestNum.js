function largestNum(arr) {
  let largestNum = arr[0];
  for (let num of arr) {
    if (num > largestNum) {
      largestNum = num;
    }
  }
  return largestNum;
}
console.log(
  "🚀 ~ largestNum ~ largestNum:",
  largestNum([121, 1231, 222, 3333])
);
