function reverseString(str) {
  let revStr = "";
  for (let char of str) {
    revStr = char + revStr;
  }
  return revStr;
}
console.log(reverseString("hello world"));
