// curried function
function createMultiplier(a){
    return function multiply(b){
      return a*b
    }
  }
  
  const curriedFunc = (a,b)=>createMultiplier(a,b)
  
  console.log(curriedFunc(5)(3))

function once(){
    let count = 0;
    return function (){
        if(count >0){
            return 0
        }
        count++
        return count
    }
}
let counter = once()
console.log(counter())
console.log(counter())
console.log(counter())