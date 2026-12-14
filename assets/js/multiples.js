const rangeStart = 10;
const rangeEnd = 50;
const divisor = 5;

for (let i = rangeStart; i <= rangeEnd; i++) {
  if (i % divisor === 0) {
    console.log(i);
  }
}
