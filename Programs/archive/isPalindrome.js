function isPalindrome(string) {
  const modifiedString = string.replace(/\W/g, "").toLowerCase();
  return modifiedString === modifiedString.split("").reverse().join("");
}

console.log(isPalindrome("A man, a plan, a canal, Panama"));
console.log(isPalindrome("racecar"));
console.log(isPalindrome("hello"));
