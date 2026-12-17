function sumOfNumber(num) {
  // let number = JSON.stringify(num);
  let total = 0;
  while (num > 0) {
    let a = num % 10;
    total = total + a;
    num = parseInt(num / 10);
  }
  return total;
  // console.log("🚀 ~ sumOfNumber ~ number:", number.split(""));
  // return number.split("").reduce((acc, curr) => +acc + +curr, 0);
}
console.log(sumOfNumber(12345));
