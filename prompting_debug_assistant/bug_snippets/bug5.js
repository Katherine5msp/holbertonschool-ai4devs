// Calculate the total price with tax.

function totalWithTax(price, taxRate) {
  const tax = price * taxRate;
  return price + tax;
}

const itemPrice = "100";
const result = totalWithTax(itemPrice, 0.1);
console.log(result);
console.log(typeof result);
