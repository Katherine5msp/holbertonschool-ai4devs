// Calculate the total price with tax.

function totalWithTax(price, taxRate) {
  const numericPrice = Number(price);
  const tax = numericPrice * taxRate;
  return numericPrice + tax;
}

console.assert(totalWithTax("100", 0.1) === 110, "test 1 failed");
console.assert(totalWithTax(200, 0.1) === 220, "test 2 failed");
console.assert(totalWithTax("50", 0.2) === 60, "test 3 failed");
const itemPrice = "100";
const result = totalWithTax(itemPrice, 0.1);
console.log(result);
console.log(typeof result);
console.log("bug5_fixed: all tests pass");
