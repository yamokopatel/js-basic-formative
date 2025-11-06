class Product{
    constructor(title,category,price,count){
        this.title = new String(title);
        this.category = new String(category);
        this.price = new Number(price);
        this.count = new Number(count);
    }
}

var catalog = new Array(
    new Product("Blender", "electronics", 15.29, 21),
    new Product("Mixer", "electronics", 12.89, 15),
    new Product("Shoes", "clothes", 22.59, 34)
);

//// 1. ////
for(let a = 0; a < catalog.length; a++){
    if(catalog[a].category == "electronics"){
        let productTitle = catalog[a].title;
        console.log(productTitle);
    }
}

//// 2. ////
let coSum = 0;
for(let a = 0; a < catalog.length; a++){
    coSum += (catalog[a].price * catalog[a].count);
}
let answer = new String("Kopējā summa: ");
answer += coSum;
answer += " EUR";
console.log(answer);