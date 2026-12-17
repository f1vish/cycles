const borderSymbolReverse = "*";
const emptySymbolReverse = " ";
const minSizeReverse = 2;
const maxSizeReverse = 50;
const rawSizeDiagonalReverse = prompt(
  `Введіть розмір сторони квадрата (від ${minSizeReverse} до ${maxSizeReverse}):`,
);

if (rawSizeDiagonalReverse === null || rawSizeDiagonalReverse.trim() === "") {
  console.log("Дані не введені");
} else {
  const squareSize = Number(rawSizeDiagonalReverse);

  if (
    Number.isNaN(squareSize) ||
    !Number.isInteger(squareSize) ||
    squareSize < minSizeReverse ||
    squareSize > maxSizeReverse
  ) {
    console.log(`Число занадто велике або некоректне`);
  } else {
    const lastIndex = squareSize - 1;

    for (let row = 0; row < squareSize; row++) {
      let line = "";
      for (let col = 0; col < squareSize; col++) {
        const isBorder =
          row === 0 || row === lastIndex || col === 0 || col === lastIndex;
        const isReverseDiagonal = row + col === lastIndex;

        if (isBorder || isReverseDiagonal) {
          line += borderSymbolReverse;
        } else {
          line += emptySymbolReverse;
        }
      }
      console.log(line);
    }
  }
}
