import { Sasi } from "../src/Sasi.js";

export class Kiran extends Sasi{

    hello(){
        console.log("Hello")
    }
    world(){
        console.log("World")
    }
}

const s = new Kiran()
s.hello()
s.world()