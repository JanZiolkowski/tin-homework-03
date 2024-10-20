//Task 10.	An example of using classes to create objects -
// objects should have at least 3 fields of different types, a constructor and 1 method doing something (1 point)

class Person{
    constructor(_fName, _lName){
        this.fName = _fName;
        this.lName = _lName;
    }

    sayHello(){
        console.log(`Hello, my name is ${this.fName}`)
    }

}

const p1 = new Person("Jan", "Kowalski");
console.log(p1);
p1.sayHello();