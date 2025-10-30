/*
  Author: Richard Rowe - richard_rowe@student.uml.edu
  Course: COMP 4610 – GUI I
  Assignment: HW3 – Creating an Interactive Dynamic Table
  Description: Handles user input validation, error handling, and dynamic table
               generation.
  Date: October 2025
*/

// wait for form submission
document.getElementById("tableForm").addEventListener("submit", function (e) {
    e.preventDefault(); // prevents page reload

    // read input values
    const hStart = parseInt(document.getElementById("hStart").value);
    const hEnd = parseInt(document.getElementById("hEnd").value);
    const vStart = parseInt(document.getElementById("vStart").value);
    const vEnd = parseInt(document.getElementById("vEnd").value);
    const errorMsg = document.getElementById("errorMsg");
    const container = document.getElementById("tableContainer");

    // reseting messages and table
    errorMsg.textContent = "";
    container.innerHTML = "";

    // validating input
    if (
        isNaN(hStart) || isNaN(hEnd) || isNaN(vStart) || isNaN(vEnd)
    ) {
        errorMsg.textContent = "All inputs must be numbers.";
        return;
    }

    if (hStart > hEnd || vStart > vEnd) {
        errorMsg.textContent = "Start values must be less than or equal to end values.";
        return;
    }

    if (
        hStart < -50 || hEnd > 50 ||
        vStart < -50 || vEnd > 50
    ) {
        errorMsg.textContent = "Values must be between -50 and 50.";
        return;
    }

    // generating table
    const table = document.createElement("table");

    // header row
    const headerRow = document.createElement("tr");
    headerRow.appendChild(document.createElement("th")); // empty top left
    for (let i = hStart; i <= hEnd; i++) {
        const th = document.createElement("th");
        th.textContent = i;
        headerRow.appendChild(th);
    }
    table.appendChild(headerRow);

    // table body
    for (let j = vStart; j <= vEnd; j++) {
        const row = document.createElement("tr");

        const th = document.createElement("th");
        th.textContent = j;
        row.appendChild(th);

        for (let i = hStart; i <= hEnd; i++) {
            const td = document.createElement("td");
            td.textContent = i * j;
            row.appendChild(td);
        }

        table.appendChild(row);
    }

    // add to page
    container.appendChild(table);
});