const scores6: number[] = [8, 5, 1, 3];
let total6: number = 0;

for (const score of scores6) {
  total6 += score;
}

const average6: number = total6 / scores6.length;
let aboveAverage: number = 0;
let belowAverage: number = 0;
let equalAverage: number = 0;

for (const score of scores6) {
  if (score > average6) {
    aboveAverage++;
  } else if (score < average6) {
    belowAverage++;
  } else {
    equalAverage++;
  }
}

console.log(`Above average: ${aboveAverage}`);
console.log(`Below average: ${belowAverage}`);
console.log(`Equal average: ${equalAverage}`);