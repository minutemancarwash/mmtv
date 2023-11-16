var salesData = [
    { name: "Jason C", salesWeekToDate: 40, totalSalesThisMonth: 89 },
    { name: "Jerry C", salesWeekToDate: 8, totalSalesThisMonth: 21 },
    { name: "Customer Portal", salesWeekToDate: 1, totalSalesThisMonth: 5 },
    { name: "Bryan D", salesWeekToDate: 20, totalSalesThisMonth: 20 },
    { name: "Ree H", salesWeekToDate: 0, totalSalesThisMonth: 1 },
    { name: "Joe H", salesWeekToDate: 8, totalSalesThisMonth: 12 },
    { name: "Percy J", salesWeekToDate: 0, totalSalesThisMonth: 1 },
    { name: "Jeremy K", salesWeekToDate: 0, totalSalesThisMonth: 2 },
    { name: "Tonia K", salesWeekToDate: 6, totalSalesThisMonth: 6 },
    { name: "Kiosk", salesWeekToDate: 10, totalSalesThisMonth: 101 },
    { name: "Mobile", salesWeekToDate: 0, totalSalesThisMonth: 6 },
    { name: "Adrian O", salesWeekToDate: 11, totalSalesThisMonth: 25 },
    { name: "Rabeea S", salesWeekToDate: 2, totalSalesThisMonth: 15 },
    { name: "Quinn S", salesWeekToDate: 14, totalSalesThisMonth: 64 },
    { name: "Aaliyah S", salesWeekToDate: 0, totalSalesThisMonth: 8 },
    { name: "Fadi T", salesWeekToDate: 13, totalSalesThisMonth: 29 },
];

function getSalesPace(salesThisMonth, daysInMonth, currentDay) {
    return (salesThisMonth / currentDay) * daysInMonth;
}

function updateLeaderboard() {
    var today = new Date();
    var daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    var currentDay = today.getDate();

    var leaderboardRows = salesData.map(salesperson => {
        var pace = getSalesPace(salesperson.totalSalesThisMonth, daysInMonth, currentDay);
        return `<tr>
                    <td>${salesperson.name}</td>
                    <td>${salesperson.salesWeekToDate}</td>
                    <td>${pace.toFixed(2)}</td>
                </tr>`;
    }).join('');

    var leaderboardHTML = `
        <div class="card-body" style="overflow-x: auto;>
            <h5 class="card-title">Sales Leaderboard</h5>
            <table class="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Sales Week-to-Date</th>
                        <th>Pace for the Month</th>
                    </tr>
                </thead>
                <tbody id="salesLeaderboard">${leaderboardRows}</tbody>
            </table>
        </div>
    `;

    document.getElementById("salesNumbers").innerHTML = leaderboardHTML;
}

updateLeaderboard();
console.log('Inserted sales leaderboard div');
