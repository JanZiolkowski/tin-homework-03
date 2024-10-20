//Task 6.	A function accepting two (or more) parameters, checking if they are numbers or can be converted to numerical values and
// performing calculations on them or (if this is not possible) returning an error (1 point)

function fun(...args){
    let i = 1
    console.log("calling the function....")
    for(parameter of args){
        console.log(`-> parameter ${i++} : ${parameter}\n\t is of type: ${typeof parameter}`)
        console.log(`\t is a number : ${typeof parameter == "number"}`)
        const converitvble = Number(parameter)
        console.log(`\t is convertible to a number : ${!isNaN(parameter)}`)
    }

}

fun("123ghg", -123.23);
fun(345, [1, 2, 3]);