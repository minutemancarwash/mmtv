// This endpoint should be the URL of your Cloudflare Worker
const workerEndpoint = 'https://cvtv-add-headers-by-ip-filter.owo-e53.workers.dev/';

// Function to check if the TV's IP is in the approved list
function isApprovedIP(ip, approvedIPs) {
    return approvedIPs.includes(ip);
}

// List of approved IP addresses
const approvedIPs = ['50.253.244.202', '96.80.246.29', '68.42.224.240', '70.90.139.5', '50.210.163.153', '50.252.94.133'];

// Fetch the client's IP address from a service
fetch('https://api.ipify.org?format=json')
    .then(response => response.json())
    .then(data => {
        console.log('Client IP:', data.ip); // Logging the client's IP address

        if (isApprovedIP(data.ip, approvedIPs)) {
            console.log('IP is on the approved list, proceeding with request to Cloudflare Worker.');

            // If IP is approved, make a request to the Cloudflare Worker
            fetch(workerEndpoint, {
                method: 'GET',
                mode: 'cors'
            })
            .then(response => {
                console.log('Received response from Cloudflare Worker:', response.status);
                return response.text();
            })
            .then(data => {
                // Handle the data received from the worker
                console.log('Data received from Worker:', data);
            })
            .catch(error => console.error('Error in fetching data from Worker:', error));
        } else {
            console.error('Access denied: IP not approved', data.ip);
        }
    })
    .catch(error => console.error('Error in fetching client IP:', error));
