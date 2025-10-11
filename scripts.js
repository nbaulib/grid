// Declare global variables
let numRows = 0;
let numCols = 0;
let colorSelected;

const grid = document.getElementById("grid");

// when any button is clicked update
onclick = (event) => {
    document.getElementById("label").textContent = ` ${numRows} × ${numCols}`;
}

// fill single cell
function colorCell(cell) {
    cell.onclick = function () {
        cell.style.backgroundColor = colorSelected;
    };
}

// Add a row
function addR() {
    // if no cols make 1 col
    if (numCols == 0) {
        numCols = 1;
    }

    const row = grid.insertRow();
    for (let i = 0; i < numCols; i++) {
        const cell = row.insertCell();
        colorCell(cell);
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
        const cell = rows[i].insertCell();
        colorCell(cell);
    }

    numCols++;
}

// Remove a row
function removeR() {

    grid.deleteRow(-1);
    numRows--;

    // reset cols
    if (numRows <= 0) {
        numRows = 0;
        numCols = 0;
    }
}

// Remove a column
function removeC() {

    const rows = grid.getElementsByTagName("tr");
    for (let i = 0; i < rows.length; i++) {
        // opposite of addC
        rows[i].deleteCell(-1);
    }

    numCols--;

    // resets grid values
    if (numCols <= 0) {
        numCols = 0;
        numRows = 0;

        // deletes all rows until 0
        while (grid.rows.length > 0) {
            grid.deleteRow(0);
        }
    }
}

// Set global variable for selected color
function selectColor() {
    colorSelected = document.getElementById("selectedColorId").value;
}

// Fill all uncolored cells
function fillU() {
    const cells = grid.getElementsByTagName("td");

    // set background if no style OR if clearer
    for (let i = 0; i < cells.length; i++) {
        if (!cells[i].style.backgroundColor || cells[i].style.backgroundColor == "initial") {
            cells[i].style.backgroundColor = colorSelected;
        }
    }
}

// Fill all cells
function fillAll() {
    const cells = grid.getElementsByTagName("td");

    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = colorSelected;
    }
}

// Clear all cells
function clearAll() {
    const cells = grid.getElementsByTagName("td");

    for (let i = 0; i < cells.length; i++) {
        cells[i].style.backgroundColor = "initial";
    }
}