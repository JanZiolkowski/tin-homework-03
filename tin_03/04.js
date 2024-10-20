//Task 4.	A function presenting the operation of a for ... of loop (1 point)

function iterable_destructor(iterable){
    for (let x of iterable){
        console.log(x)
    }
}

iterable_destructor("Alizja")
iterable_destructor(["123",231,{times:1}])