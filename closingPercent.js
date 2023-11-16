var closingPercent = {
    "CV1": [13.25, 15.38, 10.91, 12.00, 0, 0, 0],
    "CV3": [6.82, 6.85, 4.23, 10.34, 0, 0, 0],
    "CV4": [6.98, 22.39, 26.03, 18.37, 0, 0, 0],
    "CV5": [42.86, 33.33, 26.83, 29.17, 0, 0, 0],
};

function updateClosingPercent() {
    var daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var tableHeaders = Object.keys(closingPercent);
    
    var headerRow = `<tr><th>Day</th>${tableHeaders.map(location => `<th>${location}</th>`).join('')}</tr>`;

    var tableRows = daysOfWeek.map((day, index) => {
        var dayScores = tableHeaders.map(location => `<td>${closingPercent[location][index].toFixed(2)}%</td>`).join('');
        return `<tr><td>${day}</td>${dayScores}</tr>`;
    }).join('');

    var closingPercentHTML = `
        <div class="card-body" style="overflow-x: auto;">
            <h5 class="card-title">Closing Percents</h5>
            <table class="table">
                <thead>${headerRow}</thead>
                <tbody id="closingPercentTable">${tableRows}</tbody>
            </table>
        </div>
    `;

    document.getElementById("closingPercent").innerHTML = closingPercentHTML;
}

updateClosingPercent();
console.log('Inserted closing percent div');
