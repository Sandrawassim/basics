const arr10: number[] = [1, 0, 3, 6, 2, 5];
const n10: number = arr10.length;

for (let i = 0; i < n10 - 1; i++) {
  let minIndex: number = i;

  for (let j = i + 1; j < n10; j++) {
    if (arr10[j] < arr10[minIndex]) {
      minIndex = j;
    }
  }

  if (minIndex !== i) {
    const temp = arr10[i];
    arr10[i] = arr10[minIndex];
    arr10[minIndex] = temp;
  }
}

console.log(arr10); 