// Calculate the total price with tax.

function totalWithTax(price, taxRate) {
  const numericPrice = Number(price);
  const tax = numericPrice * taxRate;
  return numericPrice + tax;
}

const itemPrice = "100";
const result = totalWithTax(itemPrice, 0.1);
console.log(result);
console.log(typeof result);
