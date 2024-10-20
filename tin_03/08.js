//Task 8.	A function accepting a function as one of the parameters (and using it in some way) + 2 example functions
// that can be used as its parameters (1 point)

function sum(p1, p2){
    console.log(p1 + p2);
}

function mul(p1, p2){
    console.log(p1 * p2)
}

function invoker(someFunction, num1, num2){
    someFunction();
}

console.log(sum);
invoker(sum);// this is how you pass the reference to the function (without brackets)
invoker(mul);

