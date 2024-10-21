//Task 9.	An example of using a constructor function to create objects - objects should have
// at least 3 fields of different types and 1 method doing something (1 point)

function Person(_fName, _lName, _age,_hobbies){
    this.fName = _fName;
    this.lName = _lName;
    this.age = _age
    this.hobbies = _hobbies


    /**
     * Here I use object's prototype to define method of all objects of class Person
     */
    Person.prototype.sayHello = function(){
        console.log(`Hello,my name is ${this.fName+" "+this.lName}.`);
        console.log(`I'm ${this.age} years old.`)

        let content=""
        for (x of _hobbies)
            content+=x+","
        content=content.slice(0,content.length-1)+".";

        console.log(`I have many hobbies, such as: `+ content )
    }
}
const Hobbies = ["sailing","chess","swimming"]
const p1 = new Person("Adam", "Kowalski",19,Hobbies);

console.log(p1);
p1.sayHello();