function longestWord(str) {
  if (str.length === 0) {
    return false;
  }
  let strArr = str.split(" ");
  if (strArr.length === 1) {
    return strArr[0];
  }
  let longWord = strArr[0];
  for (let i = 1; i < strArr.length; i++) {
    if (strArr[i].length > longWord.length) {
      longWord = strArr[i];
    }
  }
  return longWord;
}
console.log(longestWord("this is a looongggg word"));
