function flattenArr(arr) {
  let flatArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flatArr = flatArr.concat(flattenArr(arr[i]));
    } else {
      flatArr.push(arr[i]);
    }
  }
  return flatArr;
}

console.log(flattenArr([1, 2, [3, 4, [6, 7, [9, 2]], 4]]));
// Output: [1, 2, 3, 4, 6, 7, 9, 2, 4]
