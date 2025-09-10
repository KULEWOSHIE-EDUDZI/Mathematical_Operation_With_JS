/*
write a program that

1. Asks the user to enter two numbers.
2. Asks the user to choose an operator.
3. Perform the calculation.
4. Displays the results
*/

let num1 = Number(prompt("First number :"));
let num2 = Number(prompt("Second number :"));
let symbols =prompt("Choose +, -, /, *  : ");
let result;

if(symbols==="-"){
    result = num1-num2;
}else if(symbols==="+"){
    result = num1+num2;  
}else if(symbols==="*"){
    result = num1*num2;
}else if(symbols==="/"){
if( num2 !==0) {
    result = num1/num2;
}else{ 
    result="Error : Division with zero";
}
}else{
    result="use the approprate operator";
}


alert ("Result " + result);