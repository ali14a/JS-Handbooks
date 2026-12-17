// Longest Word in a String

function findLongestWord(str) {
  if (str.trim().length === 0) return 0;
  let wordsArr = str.split(" ");
  // let longestWord = "";
  // for (let word of wordsArr) {
  //   if (word.length > longestWord.length) {
  //     longestWord = word;
  //   }
  // }
  // return longestWord;
  let sortedArr = wordsArr.sort((a, b) => b.length - a.length);
  return sortedArr[0];
  // return wordsArr.reduce(
  //   (acc, currWord) => (currWord.length > acc.length ? currWord : acc),
  //   ""
  // );
}

console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));
