const arr8: number[] = [1, 2, 3, 2, 1, 6, 3, 4, 5, 2];
const distinct8: number[] = [];

for (const num of arr8) {
  let alreadyExists: boolean = false;
  for (const existing of distinct8) {
    if (existing === num) {
      alreadyExists = true;
      break;
    }
  }
  if (!alreadyExists) {
    distinct8.push(num);
  }
}

console.log(`The number of distinct numbers is ${distinct8.length}`);
console.log(`The distinct numbers are: ${distinct8.join(" ")}`);