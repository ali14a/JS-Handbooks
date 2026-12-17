function isSameArray(arr1, arr2) {
  return arr1.every((curr, index) => curr === arr2[index]);
  // return JSON.stringify(arr1) === JSON.stringify(arr2);
}
console.log(isSameArray([1, 2, 3], [1, 2, 3]));
console.log(isSameArray([1, 2, 3], [1, 2, 4]));
