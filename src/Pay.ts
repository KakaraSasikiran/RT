/*

payment:- 

cash,upi,debit,credit etc

*/

class Pay{

    pay(){
        console.log("Payment!")
    }
}
class UPI extends Pay{
    pay(){
        console.log("UPI")
    }
}
class Credit extends Pay{
    pay(){
        console.log("Credit Card!")
    }
}

const consumer = new Credit()
consumer.pay()