/* create a faulty calculator using JS 
1. it takes 2 numbers as input from the user
2. it performs wrong operations as follows :
 + ---> - 
 * ---> +
 - ---> /
 / ---> **
 it performs wrong calculation 10% of the times  
 */
 let random = Math.random()
 let a = prompt("Enter first number")
 let b = prompt("Enter second number")
 let c = prompt("Enter operation")

 let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
 }

 if(random > 0.1){
//    perform correct calculation
      alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
 }
 else{
    // perform wrong calculation
    c = obj(c)
 }
