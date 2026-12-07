/*Inheritance:-

classA
classB
extends
====
encapsulation:
========
wrapping into single unit

abstraction:
hiding unnecessary things and showing important values
abstract keyword
abstract one()
abstract two()
classA extends abstract_class{

implement un implemented methods
=====
polymorphism:
many-> forms
2:- method overloading and method overiding
1. Method Overloading:
same method signature but diffent parameters
class Student{

    Student(fname:string){
        console.log("FirstName:",fname)
    }
    Student(fname:string,id:number){
    console.log("Name:"+name+" "+"Id:"+id)
    }
    const students = new Student("hello")
    const students_one = new Student("Hello",1234);


}
}
*/

import { B } from "./World.js";

export class A extends B{
fname:string = "Hello"
    display(){
        console.log("Display")
    }
    set setFname(fname:string){
        this.fname=fname
}
    get getFname(){
        return this.fname
    }
}

const temp = new A()
temp.display()
temp.show()
console.log("FirstName:",temp.fname)
temp.setFname="Surekha"
console.log("Modified First Name:",temp.getFname)


/*

Two different class: class A,Class B
classA: fname,lname=> setters and getters
classB: email=> setters and getters
Inheritance
=======================================
Two different abstract class: class A,Class B
classA: fname,lname=>implement the un implemented methods
classB: email=> implement the un implemented methods
==============================================
class Payment: upi,netbanking,cashondelivery=> using polymorphism concept
=============================================

* 100% abstraction:- using abstract class => No
=>tommorow
====


*/