export class Three{

fname:string = "Hello"
lname:string = "World"
uname:string = "One"
password:string = "Two"
set setFname(name:string){
    this.fname = name
}
set setlastName(name:string){
    this.lname = name
}
get getLastName(){
    return this.lname
}
get getFname(){
    return this.fname
}
set setUname(uname:string){
 this.uname = uname   
}
set setPassword(password:string){
    this.password = password
}
login(uname:string,password:string){
    this.setUname=uname
    this.setPassword=password
}
displayCredentials(){
    console.log("Uname:",this.uname)
    console.log("Password",this.password)    
}
}



const app = new Three()
// console.log(app.fname)
app.setFname = "Sasi"
// console.log(app.fname)
console.log(app.getFname)
app.setlastName="Kiran"
console.log(app.getLastName)
app.login("ones","Twos")
app.displayCredentials()    

/*

class A: fname, lname
Class B: email
setters and getters


*/
