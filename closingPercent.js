async function getSalesDataFromSheet(range) {
    const spreadsheetId = '12M7t8SIJE5QXU_m-yPxxfH_ehXRjKCOmH1NXQJcUp0E';
    // Use the provided range or default to the initial value
    const actualRange = range || '11/12-11/18!B26:AC26';
    const apiKey = 'AIzaSyBTFfyncsd057Al8HC7zE1l-NVetyCjY5E';
    const encodedRange = encodeURIComponent(actualRange);
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodedRange}?key=${apiKey}`;
    console.log(`the url is ${url}`)

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        // Organizing the data
        const locations = ['CV1', 'CV3', 'CV4', 'CV5'];
        let organizedData = {};

        data.values[0].forEach((value, index) => {
            let location = locations[index % locations.length];
            if (!organizedData[location]) {
                organizedData[location] = [];
            }
            organizedData[location].push(value);
        });

        updateTable(organizedData);

    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function updateTable(data) {
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thr', 'Fri', 'Sat'];

    let tableHTML = '<table class="table"><thead><h5 class="card-title">Closing Percents</h5><tr>';

    // Add an empty header cell for alignment
    tableHTML += '<th></th>';

    // Create table headers for locations
    for (const location in data) {
        tableHTML += `<th>${location}</th>`;
    }
    tableHTML += '</tr></thead><tbody>';

    // Create rows labeled with days of the week
    for (let i = 0; i < 7; i++) {
        tableHTML += `<tr><th>${daysOfWeek[i]}</th>`;
        for (const location in data) {
            let value = data[location][i];
            // Replace '#DIV/0!' and undefined values with an empty string
            value = (value === '#DIV/0!' || value === undefined) ? '' : value;
            tableHTML += `<td>${value}</td>`;
        }
        tableHTML += '</tr>';
    }

    tableHTML += '</tbody></table>';
    // put this in to display the edit range button <div><input type="text" id="rangeInput" placeholder="Enter range (e.g., 11/12-11/18!B25:AC25)" /><button onclick="editRangeAndRefresh()">Edit Range</button></div>

    document.getElementById("closingPercent").innerHTML = tableHTML;
}


function editRangeAndRefresh() {
    const newRange = document.getElementById('rangeInput').value;
    if (newRange) {
        getSalesDataFromSheet(newRange);
    } else {
        alert("Please enter a valid range.");
    }
}

// Start the process
getSalesDataFromSheet();