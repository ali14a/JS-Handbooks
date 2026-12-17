function countVowels(str) {
  let strArr = Array.from(str);
  let count = 0;
  let vowels = ["a", "e", "i", "o", "u"];
  for (let char of strArr) {
    if (vowels.includes(char.toLowerCase())) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("Hello II sdOO"));
