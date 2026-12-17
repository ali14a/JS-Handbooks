function deepShallow(obj) {
  return JSON.parse(JSON.stringify(obj));
}
let obj = {
  name: "Nadir",
  age: "28",
  internal: {
    name: "Nadir",
  },
};
let shallowCopy = { ...obj };
let deepCopy = deepShallow(obj);
obj.name = "Rajat";
console.log(shallowCopy, "Shallow ");
console.log(deepCopy, "deep");

obj.internal.name = "Rajat";
console.log(shallowCopy, "Shallow Internal");
console.log(deepCopy, " Deep Internal");
