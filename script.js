function calculatePace(membershipsSold, nonMembers) {
    return (membershipsSold / nonMembers) * 100;
}

$(document).ready(function () {
    $.getJSON('https://cvtv.cleanviewautowash.com/data.json', function(data) {
        let tbody = $('#leaderboard-body');
        data.sales_data.forEach((person, index) => {
            let pace = calculatePace(person.total_sales, person.stores.length > 0 ? person.stores[0].non_members : 0);
            let row = `<tr>
                <th scope="row">${index + 1}</th>
                <td>${person.name}</td>
                <td>${person.stores.map(store => store.store_id).join(', ')}</td>
                <td>${person.total_sales}</td>
                <td>${pace.toFixed(2)}%</td>
            </tr>`;
            tbody.append(row);
        });
    }).fail(function() {
        console.error("Could not load data.json");
    });
});
