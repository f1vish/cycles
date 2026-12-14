const symbol = "*";
const rawSize = prompt("Введіть висоту трикутника:");

if (rawSize === null || rawSize.trim() === "") {
  console.log("Дані не введені");
} else {
  const triangleHeight = Number(rawSize);

  if (
    Number.isNaN(triangleHeight) ||
    !Number.isInteger(triangleHeight) ||
    triangleHeight <= 0
  ) {
    console.log("Введіть коректне ціле число яке більше 0");
  } else {
    let triangleOutput = "";

    for (let row = 1; row <= triangleHeight; row++) {
      let line = "";
      for (let col = 1; col <= row; col++) {
        line += symbol;
      }
      console.log(line);
    }
  }
}
