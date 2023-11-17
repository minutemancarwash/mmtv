async function getInspectionScoresFromSheet() {
    const spreadsheetId = '15-VM7cqki2teLeq2tpGOXyP_ZD8wFuWL8ZkyEJY5wFk';
    const range = 'Q4 2023!E232:Q235'; // Updated range
    const apiKey = 'AIzaSyBTFfyncsd057Al8HC7zE1l-NVetyCjY5E';
    const encodedRange = encodeURIComponent(range);
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodedRange}?key=${apiKey}`;

    console.log(`url is ${url}`);

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        console.log('Raw data from Sheets:', data);

     const storeLocations = ['CV1', 'CV3', 'CV4', 'CV5'];
        const numberOfWeeks = 13; // Assuming 13 weeks of scores
        const processedData = [];

        data.values.forEach((row, rowIndex) => {
            let scores = new Array(numberOfWeeks).fill(''); // Initialize with empty strings

            for (let i = 0; i < row.length; i++) {
                // Check if the cell is not a number; if so, retain an empty string
                scores[i] = isNaN(parseFloat(row[i])) ? '' : row[i];
            }

            processedData.push({
                location: storeLocations[rowIndex],
                scores
            });
        });

        // Fill in for any missing locations
        while (processedData.length < storeLocations.length) {
            processedData.push({
                location: storeLocations[processedData.length],
                scores: new Array(numberOfWeeks).fill('')
            });
        }

        console.log('Processed data:', processedData);
        updateInspectionTable(processedData); // Call updateInspectionTable with the processed data

    } catch (error) {
        console.error('Error fetching inspection data:', error);
    }
}

function updateInspectionTable(inspectionData) {
    console.log('Updating inspection table...');

    if (!inspectionData.length) {
        console.log('No inspection data available to display.');
        return;
    }

    // Adjust to ensure the week starts on Sunday (10/1)
    const startDate = new Date('2023-10-01'); // Adjust the year accordingly
    if (startDate.getDay() !== 0) { // If not a Sunday, adjust to the next Sunday
        startDate.setDate(startDate.getDate() + (7 - startDate.getDay()));
    }

    let tableHeaders = `<tr><th></th>${inspectionData.map(store => `<th>${store.location}</th>`).join('')}</tr>`;
    let tableRows = '';

    for (let i = 0; i < 13; i++) { // 13 weeks
        const endDate = new Date(startDate);
        endDate.setDate(endDate.getDate() + 6); // End date is Saturday of the same week

        // Format: MM/DD-MM/DD
        const dateRange = `${startDate.getMonth() + 1}/${startDate.getDate()}-${endDate.getMonth() + 1}/${endDate.getDate()}`;
        tableRows += `<tr><td>${dateRange}</td>`;

        inspectionData.forEach(store => {
            tableRows += `<td>${store.scores[i]}</td>`;
        });

        tableRows += '</tr>';
        startDate.setDate(startDate.getDate() + 7); // Move to the next Sunday
    }

    const inspectionTableHTML = `
        <div class="card-body" style="overflow-x: auto;">
            <h5 class="card-title">Weekly Inspection Scores</h5>
            <table class="table">
                <thead>${tableHeaders}</thead>
                <tbody id="inspectionScores">${tableRows}</tbody>
            </table>
        </div>
    `;

    document.getElementById("inspectionScore").innerHTML = inspectionTableHTML;
    console.log('Inspection table updated.');
}



// Start the process
getInspectionScoresFromSheet();
