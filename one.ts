let a:string = "Hello,World!"
// console.log(a)
let b:number = 10
// console.log(b)

function add(a:number,b:number):number{
    return a+b;
}
// console.log("Add:",add(1,2))

for(let i=1;i<=5;i++){
    // console.log(i)
}

function fib(n:number):number{
    if(n<=1) return n
    return fib(n-1)+fib(n-2)
    /**
     * 
     * fib(n-1)+fib(n-2)
     * n = 3:
     * fib(3-1)+fib(3-2)
     * fib(2)+fib(1)
     * fib(2-1)+1
     * fib(1)+1
     * 1+1 = 2
     */
    /*
    
    0 1 1 2 3 5 
    */
}
for(let i =0;i<=5;i++){
    // console.log(fib(i))
}
function reverse(n:number):number{
    let last,rev=0//3
    while(n!=0){
        last = n%10
        rev = rev*10+last
        n = Math.floor(n/10)
        /**
         * n/=10=>n = math.floor(n/10)
         * void=> null
         * datatype=> return
         * int add(){
         * return
         * }
         * void add(){
         * s.o.p
         * }
         */
    }
    return rev
}
console.log(reverse(123))
/*
function function_name(variablename:variable_data_type){
madam=>madam
121=> 121

}
*/
