const arr2: number[] = [1, 9, 0, 5, 4, 2];
let smallest: number = Infinity;
let secondSmallest: number = Infinity;

for (const num of arr2) {
  if (num < smallest) {
    secondSmallest = smallest;
    smallest = num;
  } else if (num < secondSmallest && num !== smallest) {
    secondSmallest = num;
  }
}

console.log(secondSmallest); 