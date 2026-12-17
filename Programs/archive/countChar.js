function countChar(str, character) {
  let count = 0;
  for (let char of str) {
    if (char.toLowerCase() === character.toLowerCase()) {
      count++;
    }
  }
  // return count;
  let strArr = Array.from(str);
  return strArr.reduce(
    (acc, char) =>
      char.toLowerCase() === character.toLowerCase() ? acc + 1 : acc,
    0
  );
}

console.log(countChar("MissIssippi", "I"));
