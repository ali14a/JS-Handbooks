function quickSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }
  let pivot = arr[arr.length - 1];
  let left = [];
  let right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > pivot) {
      right.push(arr[i]);
    } else {
      left.push(arr[i]);
    }
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
function mergeTwo(arr1, arr2) {
  let mergedArr = [...arr1, ...arr2];
  console.log("🚀 ~ mergeTwo ~ mergedArr:", mergedArr);
  return quickSort(mergedArr);
}
console.log(mergeTwo([1, 3, 2, 4, 0], [6, 4, 8, 1, 2]));
