//Task 9.	An example of using a constructor function to create objects - objects should have
// at least 3 fields of different types and 1 method doing something (1 point)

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