function quickSort(arr) {
  if (arr.length < 1) {
    return arr;
  }
  let pivot = arr[arr.length - 1];
  console.log("🚀 ~ minMaxSum ~ pivot:", pivot);
  let left = [];
  let right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
function minMaxSum(arr) {
  let sortedArr = quickSort(arr);
  console.log("🚀 ~ minMaxSum ~ sortedArr:", sortedArr);
  let minSum = sortedArr.reduce(
    (acc, curr, index) => (index === sortedArr.length - 1 ? curr : acc + curr),
    0
  );
  let maxSum = sortedArr.reduce(
    (acc, curr, index) => (index === 0 ? 0 : acc + curr),
    0
  );
  console.log("🚀 ~ minMaxSum ~ minSum:", minSum);
  console.log("🚀 ~ minMaxSum ~ maxSum:", maxSum);
}
console.log(minMaxSum([1, 2, 4, 3, 5, 33, 4, 5, 9]));
