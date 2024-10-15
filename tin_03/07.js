//code from the class

function f(...args){ //... is read as an array
    console.log(args.length);

}

f(1);
f("24", false);
f({}, [], 1);

f([1, 2, 3, 4]);