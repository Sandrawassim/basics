const arr4: number[] = [1, 4, 2, 5, -1, 8];
let evenSum: number = 0;

for (const num of arr4) {
  if (num % 2 === 0) {
    evenSum += num;
  }
}

console.log(evenSum); 