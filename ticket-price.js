var visitorAge = 12;
var isStudent = true;

var price = new String("Cena ir: ");

if(visitorAge <= 6){
    price += "0.00";
}else if(isStudent){
    price += "5.00";
}else{
    price += "10.00";
}
price += " EUR";

console.log(price);