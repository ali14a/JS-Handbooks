function sortStr(str) {
  let strArr = Array.from(str);
  if (strArr.length < 1) {
    return strArr;
  }

  console.log("🚀 ~ sortStr ~ strArr:", strArr);
  let pivot = strArr[strArr.length - 1];
  let left = [];
  let right = [];
  for (let i = 0; i < strArr.length - 1; i++) {
    console.log(strArr[i] < pivot);
    if (strArr[i] < pivot) {
      left.push(strArr[i]);
    } else {
      right.push(strArr[i]);
    }
    console.log("🚀 ~ sortStr ~ left:", left);
  }
  return [...sortStr(left), pivot, ...sortStr(right)];
}
console.log(sortStr("sbcde"));
