import { Ramya } from "./ramya.js";

export class Ex extends Ramya{

    one(){
        // console.log("One")
        return "One"
    }
    two(){
        // console.log("Two")
        return"Two"
    }
    fname:string = "Hello"
    set setFname(fname_value:string){
        this.fname=fname_value
    }
    get getFname(){
        return this.fname
    }
}

const l = new Ex()
l.setFname = "Ramya"
console.log(l.getFname)
console.log(l.one())
console.log(l.two())
/*

class A: fname,lname=>setters and getters
Class B: email=> setters and getters
classC(abstract):=> principal():void

*/
