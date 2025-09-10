/*write a program that:

1. Asks the user to enter a number N.
2. Calculates the sum of the even numbers from 1 to N.
Displays the result. */

let anyNumber = Number(prompt("Enter any Number"));
let result = 0;
let sum =0;

for(let i=0; i<=anyNumber; i+=2){
    result = result+i;
}
alert(result);

/* trying the code in the different angle*/

let n =Number(prompt("Enter any Number"));
for( let i=0; i<=n; i++){
    if(i%2===0){
        sum = sum + i;
    }
}
alert(sum);
