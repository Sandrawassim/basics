const arr9: number[] = [1, 2, 3, 1, 3, 6];
const counts9 = new Map<number, number>();

for (const num of arr9) {
  const currentCount = counts9.get(num) ?? 0;
  counts9.set(num, currentCount + 1);
}

for (const [num, count] of counts9.entries()) {
  console.log(`${num}->${count}`);
}