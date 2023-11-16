function autoRefreshPage() {
    const refreshMins = 10;
    const refreshInterval = refreshMins * 60 * 1000; // 10 minutes in milliseconds
    const startTime = new Date().getTime(); // Get current time at start

    // Function to update countdown
    function updateCountdown() {
        const currentTime = new Date().getTime();
        const timeLeft = startTime + refreshInterval - currentTime;
        const minutes = Math.floor(timeLeft / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        // Display the countdown in the footer
        document.getElementById('countdown').innerHTML = `Next refresh in ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} mins`;

        if (timeLeft < 0) {
            clearInterval(interval); // Stop the interval after refresh
            location.reload();
        }
    }

    // Update countdown every second
    const interval = setInterval(updateCountdown, 1000);

    console.log(`refresh interval set to ${refreshMins} minutes`);
}

window.onload = function() {
    autoRefreshPage();
};
