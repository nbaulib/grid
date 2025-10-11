// Declare global variables
let numRows = 0;
let numCols = 0;
let colorSelected;

const grid = document.getElementById("grid");

// Add a row
function addR() {
    // if no cols make 1 col
    if (numCols == 0) {
        numCols = 1;
    }

    const row = grid.insertRow();
    for (let i = 0; i < numCols; i++) {
        row.insertCell();
    }
    numRows++;
}

// Add a column
function addC() {
    // if no rows add row
    if (numRows === 0) {
        addR();
        return;
    }

    const rows = grid.getElementsByTagName("tr");
    for (let i = 0; i < rows.length; i++) {
        rows[i].insertCell();
    }

    numCols++;
}

// Remove a row
function removeR() {
    if (numRows == 0) {
        alert("Nothing to Remove");
        numCols = 0;
    };

    grid.deleteRow(-1);
    numRows--;

    // prevents negative nums
    if (numRows <= 0) {
        numRows = 0;
    }
}

// Remove a column
function removeC() {
    if (numCols == 0) {
        alert("Nothing to Remove");
        numRows = 0;
    };

    const rows = grid.getElementsByTagName("tr");
    for (let i = 0; i < rows.length; i++) {
        // opposire of addC
        rows[i].deleteCell(-1);
    }

    numCols--;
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