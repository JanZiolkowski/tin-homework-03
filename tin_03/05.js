//Task 5.	A function presenting the operation of an if statement (1 point)


function discount(number_of_products) {
    if( typeof number_of_products === 'number'){
        if (3<number_of_products && number_of_products<6) {
            return "Discount 10%;"
        } else if (number_of_products>6) {
            return "Discount 20%";
        } else {
            return "No Discount";
        }
    }
}

console.log(discount(2))
console.log(discount(5))
console.log(discount(8))