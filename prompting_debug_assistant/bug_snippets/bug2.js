// Calculate the average of an array of numbers.

function average(numbers) {
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
  }
  return total / (numbers.length - 1);
}

const scores = [80, 90, 100];
console.log(average(scores));
console.log(average([10, 20]));
console.log(average([5]));
