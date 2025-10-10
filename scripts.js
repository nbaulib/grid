// Declare global variables
let numRows = 0;
let numCols = 0;
let colorSelected;

const grid = document.getElementById("grid");
const row = document.createElement("tr");

// Add a row
function addR() {
    
    // if no cols make 1 col
    if (numCols == 0) {
        numCols = 1;
    }

    // Add cells to the new row
    for (let i = 0; i < numCols; i++) {
        const cell = document.createElement("td");
        row.appendChild(cell);
    }

    grid.appendChild(row);
    numRows++;
}

// Add a column
function addC() {
    //if no row add row
    if (numRows == 0) {
        numRows = 1;
    }

    // Add cells to the new row
    for (let i = 0; i < numRow; i++) {
        const cell = document.createElement("td");
        row.appendChild(cell);
    }

    rows[r].appendChild(cell);
    numRows++;
}

// Remove a row
function removeR() {
    alert("Clicked Remove Row"); // Replace this line with your code.
}

// Remove a column
function removeC() {
    alert("Clicked Remove Col"); // Replace this line with your code.
}

// Set global variable for selected color
function selectColor() {
    colorSelected = document.getElementById("selectedColorId").value;
    console.log(colorSelected);
}

// Fill all uncolored cells
function fillU() {
    alert("Clicked Fill All Uncolored"); // Replace this line with your code.
}

// Fill all cells
function fillAll() {
    alert("Clicked Fill All"); // Replace this line with your code.
}

// Clear all cells
function clearAll() {
    alert("Clicked Clear All"); // Replace this line with your code.
}