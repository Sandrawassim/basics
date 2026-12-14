const arr7: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const reversed7: number[] = [];

for (let i = arr7.length - 1; i >= 0; i--) {
  reversed7.push(arr7[i]);
}

console.log(reversed7.join(" ")); 