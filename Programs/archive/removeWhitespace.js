function removeWhite(str) {
  let prevChar = str[0];
  let updatedStr = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " " && prevChar === " ") {
      continue;
    } else {
      prevChar = str[i];
      updatedStr += str[i];
    }
  }
  return str.replace;
}
console.log(removeWhite("This has    white   space"));
