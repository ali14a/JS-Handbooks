function isPowerOfTwo(num) {
  return (num & (num - 1)) === 0;
  // let rem = num;
  // while (rem > 1) {
  //   rem = rem / 2;
  // }
  // console.log(rem);
  // return rem === 1;
}

console.log(isPowerOfTwo(160));
