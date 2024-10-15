// code from class, and it is an unfinished one
// way too fast to be able to rewrite what he wrote

function fun(param1, param2){
    console.log(`param1: ${param1} (${typeof param1})), param2: (${typeof param2})`)
    const num1 = Number(param1);
    console.log("param1 is a number? " + !isNaN(num1));


}

fun("123ghg", 123);
fun(345, [1, 2, 3]);