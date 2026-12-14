const scores5: number[] = [40, 55, 70, 58];
let bestScore: number = scores5[0];

for (let i = 1; i < scores5.length; i++) {
  if (scores5[i] > bestScore) {
    bestScore = scores5[i];
  }
}

for (let i = 0; i < scores5.length; i++) {
  const score = scores5[i];
  let grade: string;

  if (score >= bestScore - 10) {
    grade = "A";
  } else if (score >= bestScore - 20) {
    grade = "B";
  } else if (score >= bestScore - 30) {
    grade = "C";
  } else if (score >= bestScore - 40) {
    grade = "D";
  } else {
    grade = "F";
  }

  console.log(`Student ${i + 1} score is ${score} and grade is ${grade}`);
}