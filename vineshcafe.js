let item = "cake";
let price;

switch (item) {
    case "coffee":
        price = 50;
        break;

    case "tea":
        price = 20;
        break;

    case "cake":
        price = 90;
        break;

    case "burger":
        price = 120;
        break;

    default:
        price = 0;
        console.log("Item not found");
}

console.log("Total Bill: ₹" + price);

 
