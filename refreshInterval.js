function autoRefreshPage() {
    const refreshMins = 0.5;
    const refreshInterval = refreshMins * 60 * 1000; // 10 minutes in milliseconds

    // Function to calculate and display the refresh time
    function displayRefreshTime() {
        const currentTime = new Date();
        const refreshTime = new Date(currentTime.getTime() + refreshInterval);
        const formattedTime = refreshTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });

        // Display the refresh time
        document.getElementById('countdown').innerHTML = `The page will be refreshed at ${formattedTime}`;
    }

    displayRefreshTime(); // Call the function to display the time

    setTimeout(function() {
        location.reload();
    }, refreshInterval);
}

window.onload = function() {
    autoRefreshPage();
};
