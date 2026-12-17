function removeDuplicates(arr) {
  let obj = {};
  let uniqueArr = [];
  for (let num of arr) {
    if (!obj[num]) {
      obj[num] = 1;
    } else {
      obj[num]++;
    }
  }
  for (let key in obj) {
    console.log(obj[key]);
    if (obj[key] === 1) {
      uniqueArr.push(key);
    }
  }
  console.log("🚀 ~ removeDuplicates ~ obj:", obj);
  return uniqueArr;
}

console.log(removeDuplicates([1, 2, 1, 2, 2, 3, 4, 5, 2, 6]));
