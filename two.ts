let n:number = 153
let sum = 0
while(n!=0){
    let last = n%10
    n = Math.floor(n/10)
    let values=Math.pow(last,3)
    sum+=values
}
console.log(sum)
let count = 0
for(let n=1;n<=5;n++){
    count = 0
    for(let i = 1;i<=n;i++){
        if(n%i==0){
            count+=1
        }
    }
    if(count==2){
        console.log(n)
    }
}
