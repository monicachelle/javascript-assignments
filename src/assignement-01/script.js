function generateMatrixInputs() {
  let rows = Number(document.getElementById("rowsCount").value);
  let cols = Number(document.getElementById("colsCount").value);
  let container = document.getElementById("matrixInputs");

  container.innerHTML = "";

  let headingA = document.createElement("h3");
  headingA.textContent = "Matrix A";
  container.appendChild(headingA);

  let gridA = document.createElement("div");
  gridA.className = "matrix-grid";
  gridA.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  let headingB = document.createElement("h3");
  headingB.textContent = "Matrix B";

  let gridB = document.createElement("div");
  gridB.className = "matrix-grid";
  gridB.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  for (let i = 0; i < rows * cols; i++) {
    let inputA = document.createElement("input");
    inputA.type = "number";
    inputA.id = "a" + i;
    gridA.appendChild(inputA);

    let inputB = document.createElement("input");
    inputB.type = "number";
    inputB.id = "b" + i;
    gridB.appendChild(inputB);
  }

  container.appendChild(gridA);
  container.appendChild(headingB);
  container.appendChild(gridB);
}

function sumMatrices() {
  let rows = Number(document.getElementById("rowsCount").value);
  let cols = Number(document.getElementById("colsCount").value);

  let output = "";

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      let index = i * cols + j;
      let valA = Number(document.getElementById("a" + index).value);
      let valB = Number(document.getElementById("b" + index).value);
      output += (valA + valB) + " ";
    }
    output += "\n";
  }

  document.getElementById("matrixResult").textContent = output;
}

class Pyramid {
  constructor(rows) {
    this.rows = rows;
  }

  generate() {
    let output = "";
    for (let i = 1; i <= this.rows; i++) {
      output += " ".repeat(this.rows - i);
      output += "*".repeat(2 * i - 1);
      output += "\n";
    }
    return output;
  }
}

function generatePyramid() {
  let rows = Number(document.getElementById("rows").value);
  let pyramid = new Pyramid(rows);
  document.getElementById("pyramidResult").textContent = pyramid.generate();
}

function processTool() {
  let tool = document.getElementById("toolSelect").value;
  let input = document.getElementById("toolInput").value;
  let result = "";

  switch(tool) {
    case "reverseNumber":
    case "reverseString":
      result = input.split("").reverse().join("");
      break;

    case "armstrong":
      let sum = 0;
      let digits = input.length;
      for (let d of input) {
        sum += Math.pow(Number(d), digits);
      }
      result = (sum == input) ? "Armstrong Number" : "Not Armstrong";
      break;

    case "palindrome":
      let reversed = input.split("").reverse().join("");
      result = (input === reversed) ? "Palindrome" : "Not Palindrome";
      break;
  }

  document.getElementById("toolResult").textContent = result;
}