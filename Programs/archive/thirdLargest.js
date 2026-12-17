function sortArr(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  let pivot = arr[arr.length - 1];
  let left = [];
  let right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }
  return [...sortArr(left), pivot, ...sortArr(right)];
}
function thirdLargest(arr) {
  let sortedArr = sortArr(arr);
  return sortedArr[sortedArr.length - 3];
}
function generateThreeDigitRandNum(n) {
  let randomArr = [];
  while (randomArr.length !== n) {
    let randomNumber = Math.random().toFixed(3) * 1000;
    if (randomNumber > 99) {
      randomArr.push(parseInt(randomNumber));
    }
  }
  return randomArr;
}
let randomArr = generateThreeDigitRandNum(10);
console.log("🚀 ~ randomArr:", randomArr);
console.log(thirdLargest(randomArr));
