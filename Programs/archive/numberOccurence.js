function numberOccurence(arr) {
  let trackOccurence = {};
  let uniqueArr = [];
  arr.forEach((element) => {
    if (!trackOccurence[element]) {
      trackOccurence[element] = 1;
    } else {
      trackOccurence[element]++;
    }
  });
  for (let key in trackOccurence) {
    if (trackOccurence[key] === 1) {
      uniqueArr.push(key);
    }
    console.log(key);
  }
  console.log("unique elements", uniqueArr);
  return trackOccurence;
}
console.log(numberOccurence([11, 2, 2, 3, 4, 3, 11, 2, 1]));
