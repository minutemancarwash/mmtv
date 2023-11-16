async function getSalesDataFromSheet() {
    const spreadsheetId = '12M7t8SIJE5QXU_m-yPxxfH_ehXRjKCOmH1NXQJcUp0E';
    const range = '11/12-11/18!AH3:AD21';
    const apiKey = 'AIzaSyBTFfyncsd057Al8HC7zE1l-NVetyCjY5E';
    const encodedRange = encodeURIComponent(range);
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodedRange}?key=${apiKey}`;

    console.log(`url is ${url}`);

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();

        console.log('Raw data from Sheets:', data);

        const processedData = data.values.map(row => ({
            name: row[4], // Name is in the 5th position
            salesNumber: parseInt(row[0]) // Sales number is in the 1st position
        })).filter(person => person.name).sort((a, b) => b.salesNumber - a.salesNumber); // Filter out empty names and sort

        console.log('Processed and sorted data:', processedData);
        updateLeaderboard(processedData); // Call updateLeaderboard with the processed data

    } catch (error) {
        console.error('Error fetching sales data:', error);
    }
}

function updateLeaderboard(salesData) {
    console.log('Updating leaderboard...');

    if (!salesData.length) {
        console.log('No sales data available to display.');
        return;
    }

    console.log('Fetched sales data:', salesData);

    const leaderboardRows = salesData.map(salesperson => `<tr>
        <td>${salesperson.name}</td>
        <td>${salesperson.salesNumber}</td>
    </tr>`).join('');

    const leaderboardHTML = `
        <div class="card-body" style="overflow-x: auto;">
            <h5 class="card-title">Sales Leaderboard</h5>
            <table class="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Sales Number</th>
                    </tr>
                </thead>
                <tbody id="salesLeaderboard">${leaderboardRows}</tbody>
            </table>
        </div>
    `;

    document.getElementById("salesNumbers").innerHTML = leaderboardHTML;
    console.log('Leaderboard updated.');
}

// Start the process
getSalesDataFromSheet();