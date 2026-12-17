function hashedString(str) {
  let st = "";
  st.ca;
  if (str.trim().lenght === 0 || str.trim().length === 280) {
    return false;
  }
  let strArr = str.split(" ");

  return (
    `#` +
    strArr.map((word) => word.charAt(0).toUpperCase() + word.substr(1)).join("")
  );
}

console.log(hashedString("This a normal string"));
