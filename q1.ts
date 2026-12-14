const arr1: number[] = [8, 0, 1, 5];
let min: number = arr1[0];

for (let i = 1; i < arr1.length; i++) {
  if (arr1[i] < min) {
    min = arr1[i];
  }
}

console.log(min); 