function autoRefreshPage() {
    // Set the time for auto-refresh (10 minutes in this case)
    const refreshMins = 10;
    const refreshInterval = refreshMins * 60 * 1000; // 10 minutes in milliseconds


    console.log(`refresh interval set to ${refreshMins} minutes`);

    setTimeout(function() {
        location.reload();
    }, refreshInterval);
}

// Call the function when the page loads
window.onload = function() {
    autoRefreshPage(); // New function to refresh page
};
