// Calculate the average of an array of numbers.

function average(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total / numbers.length;
}

console.assert(average([80, 90, 100]) === 90, "test 1 failed");
console.assert(average([10, 20]) === 15, "test 2 failed");
console.assert(average([5]) === 5, "test 3 failed");
console.log(average([80, 90, 100]));
console.log(average([10, 20]));
console.log(average([5]));
console.log("bug2_fixed: all tests pass");
