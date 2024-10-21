//Task 8.	A function accepting a function as one of the parameters (and using it in some way) + 2 example functions
// that can be used as its parameters (1 point)

function sum(p1, p2){
    console.log(p1 + p2);
}

function mul(p1, p2){
    console.log(p1 * p2)
}
function divide(p1, p2){
    if (p2 ==0){throw "You cannot divide by zero!"}
    else{console.log(p1 / p2)}
}
function substract(p1, p2){
    console.log(p1 - p2)
}

/**
 * Here we can describe a really nice functionality, that the calculate function will catch all errors connected with executinginvoked function someFunction
 * @param someFunction
 * @param num1
 * @param num2
 */
function calculate(someFunction, num1, num2){

    try {
        // if(someFunction.arguments.size !== 2){throw "given function doesn't have two arguments!"}

    someFunction(num1,num2);
    }catch(err){
    console.log(err)
    }
}

console.log(sum);
calculate(sum,1,1);// this is how you pass the reference to the function (without brackets)
calculate(mul,2,2);
calculate(divide, 2, 0); //This will throw an error

calculate(substract,1,2)

