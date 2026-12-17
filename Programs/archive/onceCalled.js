function onceFn(fn, ...args) {
  let called = false;
  if (!called) {
    called = true;
    console.log(typeof fn);
    fn.apply(this, args);
  }
}
function fn(a, b, c) {
  return a * b * c;
}
console.log(typeof fn);
console.log(onceFn(fn(1, 2, 3)));
console.log(onceFn(fn(2, 4, 6)));
