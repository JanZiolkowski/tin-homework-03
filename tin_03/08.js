//Task 8.	A function accepting a function as one of the parameters (and using it in some way) + 2 example functions
// that can be used as its parameters (1 point)

function sum(p1, p2){
    console.log(p1 + p2);
}

function mul(p1, p2){
    console.log(p1 * p2)
}
function divide(p1, p2){
    if (p2 ==0){console.log("You cannot divide by zero!")}
    else{console.log(p1 / p2)}
}
function substract(p1, p2){
    console.log(p1 - p2)
}

function calculate(someFunction, num1, num2){
    someFunction(num1,num2);
}

console.log(sum);
calculate(sum,1,1);// this is how you pass the reference to the function (without brackets)
calculate(mul,2,2);
calculate(divide,2,0);

