function anagrams(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  let obj1 = {};
  let obj2 = {};
  for (let i = 0; i < str1.length; i++) {
    if (obj1[str1[i]]) {
      obj1[str1[i]];
    } else {
      obj1[str1[i]]++;
    }
    if (obj2[str2[i]]) {
      obj2[str2[i]];
    } else {
      obj2[str2[i]]++;
    }
  }
  return obj1 === obj2;
}

console.log(anagrams("live", "evil"));
