function newPrice(currentPrice, discount) {

    if(typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }
    if(discount < 0 || discount > 100) {
        return "Invalid";
    }

  const discountPrice = (currentPrice * discount) / 100;
  const finalPrice = (currentPrice - discountPrice).toFixed(3);

  return finalPrice;
}

// const result = newPrice(1500,20);
// const result = newPrice(2000,15);
// const result = newPrice(2000,-15);
// const result = newPrice(2000,100.001);
// const result = newPrice(1200,7);
// const result = newPrice("1000",10);
const result = newPrice(2000,17.17);
// const result = newPrice(500,"5");
console.log(result);