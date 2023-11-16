var inspectionScores = {
    "CV1": [78.00, 81.05, 75.68, 70.35], // Last four weeks' scores for CV1
    "CV3": [77.00, 79.25, 74.78, 70.12], // Last four weeks' scores for CV3
    "CV4": [90.00, 79.25, 74.78, 70.12], // Last four weeks' scores for CV3
    "CV5": [76.00, 80.75, 74.78, 70.12], // Last four weeks' scores for CV3
};

function updateInspectionScores() {
    var tableRows = Object.entries(inspectionScores).map(([location, scores]) => {
        var scoresHtml = scores.map(score => `<td>${score.toFixed(2)}%</td>`).join('');
        return `<tr><td>${location}</td>${scoresHtml}</tr>`;
    }).join('');

    var inspectionScoresHTML = `
        <div class="card-body" style="overflow-x: auto;>
            <h5 class="card-title">Inspection Scores</h5>
            <table class="table">
                <thead>
                    <tr>
                        <th>Location</th>
                        <th>Week 1</th>
                        <th>Week 2</th>
                        <th>Week 3</th>
                        <th>Week 4</th>
                    </tr>
                </thead>
                <tbody id="inspectionScoreTable">${tableRows}</tbody>
            </table>
        </div>
    `;

    document.getElementById("inspectionScore").innerHTML = inspectionScoresHTML;
}

updateInspectionScores();
console.log('Inserted inspection scores div');
