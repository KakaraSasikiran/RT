/*

121:=>

121:<=>121
n = 121
last_digit:1
=>121%10=> 1
rev=0
rev*10_+last_digit
0*10=0+1=>1
====
last_digit=1
rev=1
n = n/10=>12/10
n = 12
======
last_digit=12%10=2
rev= 1*10+2=>12
n = n/10=>1/10=1
=====
last_digit = 1%10=>1
rev = 12*10+1=>121
n =>break
==========
function main(){

let n:number = 121
let last_number,reverse_number=0
while(n!=0){

    last_number = n%10
    reverse_number=reverse_number*10+last_number
    n=math.floor(n/10)

}
console.log(reverse_number)
}


*/

// function main(){

//     var n:number = 121
//     var last_number,reverse_number=0
//     while(n!=0){
//         last_number = n%10
//         reverse_number = reverse_number*10+last_number
//         n = Math.floor(n/10)
//     }
//     console.log(reverse_number)
//     let temp = reverse_number
//   if(reverse_number==temp){
//     console.log("palindrome")
//   }
//   else{
//     console.log("Not Palindrome")
//   }

// }
// main()


let x:string = "Hello World"
console.log(x)
console.log("length of string:"+x.length)
console.log("Char at index of 0:"+x.charAt(0))
// console.log(x.replace('l','R'))
console.log(x.replaceAll('l','R'))

/*
Reverse of string: Ramya=> aymaR
print charAtIndex from 1 to 3 string value: input: Ramya Sree=> amy
split the string:=> input: Ramya Sree => output: Ramya
                                                sree
Reverse the first half of the Ramya Sree:=> input: Ramya Sree => output:aymaR Sree
*/