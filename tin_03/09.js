// code from class

function Person(_fName, _lName){
    this.fName = _fName;
    this.lName = _lName;

    // this.sayHello = function (){
    //     console.log(`Hello my name is ${this.fName}`);
    // }

    // OR

    // this way is more preferred, only use one
    Person.prototype.sayHello = function(){
        console.log(`Hello my name is ${this.fName}`);
    }
}

const p1 = new Person("Adam", "Kowalski");
console.log(p1);
p1.sayHello();