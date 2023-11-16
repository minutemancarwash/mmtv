function autoRefreshPage() {
    var refreshMins = 10;
    var refreshInterval = refreshMins * 60 * 1000; // 10 minutes in milliseconds

    // Simplified countdown function
    function updateCountdown() {
        var timeLeft = refreshInterval / 1000; // Time left in seconds
        var minutes = Math.floor(timeLeft / 60);
        var seconds = Math.floor(timeLeft % 60);

        // Display the countdown
        document.getElementById('countdown').innerHTML = 'Next refresh in ' + minutes + ':' + seconds.toString().padStart(2, '0') + ' mins';

        if (timeLeft > 0) {
            setTimeout(updateCountdown, 1000); // Recursively call the function every second
            refreshInterval -= 1000; // Decrease the time left
        } else {
            location.reload(); // Refresh the page
        }
    }

    setTimeout(updateCountdown, 1000); // Start the countdown
}

window.onload = function() {
    autoRefreshPage();
};
