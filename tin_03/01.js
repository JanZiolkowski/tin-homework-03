//Task 1. A function presenting the operation of a for loop

function factorial(n) {
        let factorial_sum=1;
    if (!Number.isInteger(n) || n<0)
        return
    for (let i = 2; i <= n ; i++){
        factorial_sum*=i
    }
    console.log(n+"! = "+factorial_sum)
}
factorial(-1);
factorial(0);
factorial(1);
factorial(9);