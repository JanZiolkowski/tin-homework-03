//Task 7. A function accepting a variable number of parameters and doing something with them (1 point)

function functionRestAsAString(...args){ //... is read as an array
    var string = "Function Rest Parameters: "
    if (args.length===0){
        string +="empty"
    }
    for (x of args)
    {

        if (typeof x === "number" || typeof x === "boolean"){
        string += String(x)+",";
        }else if(Array.isArray(x)){
            string += "["+x+"],"
        }else if(typeof x === "object"){
            string += "{ object: ";

            let flag_isEmpty = true;
            for (_param in x){
            flag_isEmpty=false;
                string += _param+":"+x[_param]+",";
            }
            if(flag_isEmpty){
                string +="empty  "
            }
            string = string.slice(0,string.length-1)+"}" //Is this only way to replace last comma?
        }
        else{
            string+=x+",";
        }
    }
    return string
}


let result = functionRestAsAString("24", false);

console.log(result)

let result1 = functionRestAsAString("{}", {});

console.log(result1)

let result2 = functionRestAsAString({i:1,z:2.5}, [], 1);

console.log(result2)

let result3 = functionRestAsAString(1, 2,[1,2,3,4],3, 4);

console.log(result3)
