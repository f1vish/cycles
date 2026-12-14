const borderSymbol = "*";
const emptySymbol = " ";
const rawSizeDiagonal = prompt("Введіть розмір сторони квадрата:");

if (rawSizeDiagonal === null || rawSizeDiagonal.trim() === "") {
  console.log("Дані не введені");
} else {
  const squareSize = Number(rawSizeDiagonal);

  if (
    Number.isNaN(squareSize) ||
    !Number.isInteger(squareSize) ||
    squareSize < 2
  ) {
    console.log("Введіть ціле число не менше 2.");
  } else {
    let squareOutput = "";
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
