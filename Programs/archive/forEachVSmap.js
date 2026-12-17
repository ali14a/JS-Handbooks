function mapDemo(arr) {
  let mappedValues = arr.map((item) => item * 2);
  console.log("🚀 ~ mapDemo ~ mappedValues:", mappedValues);
  return arr;
}
function forEachDemo(arr) {
  arr.forEach((item) => item * 2);
  return arr;
}
console.log(forEachDemo([1, 2, 3]));
// console.log(mapDemo([1, 2, 3]))
