const borderSymbol = "*";
const emptySymbol = " ";
const minSize = 2;
const maxSize = 50;
const rawSizeDiagonal = prompt(
  `Введіть розмір сторони квадрата (від ${minSize} до ${maxSize}):`,
);

if (rawSizeDiagonal === null || rawSizeDiagonal.trim() === "") {
  console.log("Дані не введені");
} else {
  const squareSize = Number(rawSizeDiagonal);

  if (
    Number.isNaN(squareSize) ||
    !Number.isInteger(squareSize) ||
    squareSize < minSize ||
    squareSize > maxSize
  ) {
    console.log(`Введіть ціле число від ${minSize} до ${maxSize}.`);
  } else {
    const lastIndex = squareSize - 1;

    for (let row = 0; row < squareSize; row++) {
      let line = "";
      for (let col = 0; col < squareSize; col++) {
        const isBorder =
          row === 0 || row === lastIndex || col === 0 || col === lastIndex;
        const isMainDiagonal = row === col;

        if (isBorder || isMainDiagonal) {
          line += borderSymbol;
        } else {
          line += emptySymbol;
        }
      }
      console.log(line);
    }
  }
}
