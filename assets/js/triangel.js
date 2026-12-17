const symbol = "*";
const minSizeTriangel = 1;
const maxSizeTriangel = 50;
const rawSize = prompt(
  `Введіть висоту трикутника (від ${minSizeTriangel} до ${maxSizeTriangel}):`,
);

if (rawSize === null || rawSize.trim() === "") {
  console.log("Дані не введені");
} else {
  const triangleHeight = Number(rawSize);

  if (
    Number.isNaN(triangleHeight) ||
    !Number.isInteger(triangleHeight) ||
    triangleHeight < minSizeTriangel ||
    triangleHeight > maxSizeTriangel
  ) {
    console.log(`Число занадто велике або некоректне`);
  } else {
    for (let row = 1; row <= triangleHeight; row++) {
      let line = "";
      for (let col = 1; col <= row; col++) {
        line += symbol;
      }
      console.log(line);
    }
  }
}
