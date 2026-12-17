function chekckPalindrome(str) {
  // let reverseStr=str.split('').reverse().join('')
  // console.log("🚀 ~ chekckPalindrome ~ reverseStr:", reverseStr)
  // return reverseStr===str
  for (let i = 0; i < str.length / 2 - 1; i++) {
    console.log(str[str.length - 1 - i]);
    if (str[i] !== str[str.length - i - 1]) {
      return false;
    }
  }
  return true;
}
function numPalindrome(num) {
  let revNum = 0;
  let number = num;
  while (num > 0) {
    let lastDigit = num % 10;
    revNum = revNum * 10 + lastDigit;
    num = Math.floor(num / 10);
  }
  return revNum === number;
}

// console.log(chekckPalindrome("abcdedcba"));
console.log(numPalindrome(101232101));
