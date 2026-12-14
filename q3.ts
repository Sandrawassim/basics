const arr3: any[] = [8, 0, 1, 5];
const target3: any = 1;
let found: boolean = false;

for (const item of arr3) {
  if (item === target3) {
    found = true;
    break;
  }
}

console.log(found ? "Yes" : "No"); 