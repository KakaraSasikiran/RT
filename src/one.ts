import { Two } from "./two.js";

export class One extends Two{

    fname:string = "Ramya"
    
    set fname_value(fname_test:string){
        this.fname = fname_test
    }
    get getFname():string{
        return this.fname
    }
    
    
    
    
  
}


const one = new One()
// console.log(one.fname)
one.fname_value="Sasi"
console.log(one.getFname)
