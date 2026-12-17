function debounce(func, delay) {
  let timer;
  return function (...args) {
    clearInterval(timer);
    timer = setTimeout(() => func.apply(this, args), delay);
  };
}
function findSum(a, b) {
  return console.log("sum: ", a + b);
}

debounce(findSum(1, 2), 5000);
