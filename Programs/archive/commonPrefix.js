function commonPrefix(arr) {
  let commonPrefix = ''
  for (let i = 0; i < arr.length-1; i++){
    let word = arr[i]
    let nextItemWord = arr[i+1]
    for (let j = 0; j < word.length; j++){
      if (word[j]===nextItemWord[j]) {
        commonPrefix+=word
      } else {
        return commonPrefix
      }
    }
  }
  return commonPrefix
}
console.log(commonPrefix(['flower', 'flow', 'flat']))