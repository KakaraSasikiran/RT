class Payment{
    a(){
        console.log("Payment Class")
    }
}

export class UPI extends Payment{
    a(){
        console.log("UPI Payment!")
    }
}
export class Credit_card extends Payment{
    a(){
        console.log("Credit Card")
    }
}

const c = new Credit_card()
c.a()