const colors = [
  { title: "Красный", hex: "#E32636" },
  { title: "Желтый", hex: "#FDE910" },
  { title: "Зеленый", hex: "#138808" },
  { title: "Синий", hex: "#1560BD" }
];





// const shape = document.getElementById("shape");
const shapeContainer = document.getElementById("shape-container");
const circleBtn = document.getElementById("circleBtn");
const squareBtn = document.getElementById("squareBtn");
const colorButtons = document.getElementById("color-buttons");
const clearBtn = document.getElementById("clearBtn");

function clearShape() {
  shapeContainer.innerHTML = "";
}

const redBtn = document.getElementById("redBtn");
const greenBtn = document.getElementById("greenBtn");
const blueBtn = document.getElementById("blueBtn");

// circleBtn.addEventListener("click", function () {
//     shape.style.borderRadius = "50%";
//   });

circleBtn.addEventListener("click", function () {
  clearShape();

  const shape = document.createElement("div");
  shape.id = "shape";
  shape.style.width = "100px";
  shape.style.height = "100px";
  shape.style.backgroundColor = "gray";
  shape.style.borderRadius = "50%";

  shapeContainer.appendChild(shape);
});

squareBtn.addEventListener("click", function () {
  clearShape();

  const shape = document.createElement("div");
  shape.id = "shape";
  shape.style.width = "100px";
  shape.style.height = "100px";
  shape.style.backgroundColor = "gray";

  shapeContainer.appendChild(shape);
});
// redBtn.addEventListener("click", function () {
//     shape.style.backgroundColor = "red";
//   });

// greenBtn.addEventListener("click", function () {
//     shape.style.backgroundColor = "green";
//   });

// blueBtn.addEventListener("click", function () {
//     shape.style.backgroundColor = "blue";
//   });

colors.forEach(function (color) {
  const btn = document.createElement("button");
  btn.textContent = color.title;

  btn.addEventListener("click", function () {
    const shape = document.getElementById("shape");

    // Если фигура не выбрана
    if (!shape) {
      alert("Сначала выберите фигуру");
      return;
    }

    // Изменение цвета фигуры
    shape.style.backgroundColor = color.hex;
  });

  colorButtons.appendChild(btn);
});

clearBtn.addEventListener("click", function () {
  // Если фигура есть — удаляем
  if (shapeContainer.firstChild) {
    shapeContainer.innerHTML = "";
  }
  // Если фигуры нет — ничего не делаем (по заданию)
});