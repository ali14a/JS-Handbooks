function checkTriangleType(a, b, c) {
  if (a === b && b === c) {
    return "equilateral";
  } else if (a === b || a === c || b === c) {
    return "isosceles";
  } else {
    return "scalene";
  }
}

console.log(checkTriangleType(1, 2, 3));
console.log(checkTriangleType(3, 2, 3));
console.log(checkTriangleType(3, 3, 3));
