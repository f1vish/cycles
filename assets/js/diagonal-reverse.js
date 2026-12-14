const borderSymbolReverse = "*";
const emptySymbolReverse = " ";
const rawSizeDiagonalReverse = prompt("Введіть розмір сторони квадрата:");

if (rawSizeDiagonalReverse === null || rawSizeDiagonalReverse.trim() === "") {
  console.log("Дані не введені");
} else {
  const squareSize = Number(rawSizeDiagonalReverse);

  if (
    Number.isNaN(squareSize) ||
    !Number.isInteger(squareSize) ||
    squareSize < 2
  ) {
    console.log("Введіть ціле число не менше 2.");
  } else {
    const lastIndex = squareSize - 1;

    for (let row = 0; row < squareSize; row++) {
      let line = "";
      for (let col = 0; col < squareSize; col++) {
        const isBorder =
          row === 0 || row === lastIndex || col === 0 || col === lastIndex;
        const isReverseDiagonal = row + col === lastIndex;

        if (isBorder || isReverseDiagonal) {
          line += borderSymbol;
        } else {
          line += emptySymbol;
        }
      }
      console.log(line);
    }
  }
}
