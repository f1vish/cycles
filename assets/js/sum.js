const minNumber = 1;
const maxNumber = 100;
let totalSum = 0;

for (let i = minNumber; i <= maxNumber; i++) {
  totalSum += i;
}

console.log(`Сума чисел від ${minNumber} до ${maxNumber} дорівнює ${totalSum}`);