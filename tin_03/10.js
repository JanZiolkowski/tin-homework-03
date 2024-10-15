// code from class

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