function sortAscending(arr) {
  if (arr.length === 0) {
    return [];
  }
  let newArr = arr;
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
console.log(sortAscending([3, 2, 1, 9, 7, 5])); // [1, 2, 3]
// console.log(sortAscending([1, 2, 3])); // [1, 2, 3]
// console.log(sortAscending([])); // []
