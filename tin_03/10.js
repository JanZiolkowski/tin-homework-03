//Task 10.	An example of using classes to create objects -
// objects should have at least 3 fields of different types, a constructor and 1 method doing something (1 point)

class Train{
    constructor(_name, _startStation,_endStation,_speed,lengthOfRoad){
        this.name=_name;
        this.startStation=_startStation;
        this.endStation=_endStation;
        this.speed=_speed;
        this.length=lengthOfRoad
        this.doneDistance=0;
        this.w = undefined;
    }

    simulate() {
        while (this.doneDistance < this.length)
        {
            console.log(`Distance completed: ${this.doneDistance}km / ${this.length}km`)
            this.doneDistance = this.doneDistance + this.speed;

        }

    }
    simulateGoingToStation(){
        if (typeof w === "undefined") {
            this.doneDistance=0;
            console.log("Starting route from the "+ this.startStation + " to the"+ this.endStation);
            this.simulate()
            console.log("Reached the end station "+this.endStation)
        }
    }

}

const train = new Train("PKP","Warszawa Wschodnia","Warszawa Ochota",2,20)
train.simulateGoingToStation()