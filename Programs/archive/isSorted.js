function isSorted(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      return false;
    }
  }
  return true;
}
console.log(isSorted([1, 2, 4, 5, 6, 100, 101]));
console.log(isSorted([1, 2, 4, 5]));
