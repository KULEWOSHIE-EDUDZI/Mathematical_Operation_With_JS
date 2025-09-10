/*write a javaScript program that
1. Asks the user for a Number.
2. prints the multiplication table of that number from 1 to 10.
3. Show the result either in alert() or Console

*/
let inputNumber = Number(prompt("Enter anynumber"));
let result;
 
for(let i=0; i<=10; i++){
result =i*inputNumber;

console.log(`${inputNumber} * ${i} = ${result}`);
}
