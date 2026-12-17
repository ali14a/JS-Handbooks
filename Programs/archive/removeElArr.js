function removeElement(arr, el) {
  return arr.filter((item) => item !== el);
}
console.log(removeElement([1, 2, 3, 4, 5, 4, 2, 4], 4));
