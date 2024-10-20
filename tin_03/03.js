//Task 3.	A function presenting the operation of a for ... in loop (1 point)

function primitive_toString(object){
    if(typeof object === 'object'){
        var text="{ "
        for (x in object)
            text += x+" : "+object[x] +", "

        text=text.slice(0,text.length-2)+" }"
        console.log(text)

    }
}
const transactionDetails =
    {
        id:10 ,
        dateOfTransaction: new Date(2024,5,10,8,30,23),
        amount: 254.32, currency: "dollar"}

primitive_toString(transactionDetails)

primitive_toString(["Ala",24,0.2])
