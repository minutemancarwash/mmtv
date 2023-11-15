var inspectionScores = {
    "CV1": [78.00, 81.05, 75.68, 70.35], // Last four weeks' scores for CV1
    "CV3": [77.00, 79.25, 74.78, 70.12], // Last four weeks' scores for CV3
    "CV4": [90.00, 79.25, 74.78, 70.12], // Last four weeks' scores for CV3
    "CV5": [76.00, 80.75, 74.78, 70.12], // Last four weeks' scores for CV3
};

function updateInspectionScores() {
    var content = Object.entries(inspectionScores).map(([location, scores]) => {
        var scoresHtml = scores.map(score => `<td>${score.toFixed(2)}%</td>`).join(''); // Using toFixed(2)
        return `<tr><td>${location}</td>${scoresHtml}</tr>`;
    }).join('');

    document.getElementById("inspectionScoreTable").innerHTML = content; // Make sure this ID matches your table body's ID
}

updateInspectionScores();

