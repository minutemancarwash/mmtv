function updateMessage() {
    var messages = [
        "<h5 class='card-title'>Sunday Cleaning</h5><p>&#9744; Entry Arch<br>&#9744; Presoak Arch<br>&#9744; Presoak Foamers/Rainbar<br>&#9744; High Speed Doors<br>&#9744; 1st 1/3 of Walls</p>",   // Sunday
        "<h5 class='card-title'>Monday Cleaning</h5><p>&#9744; Top Wheel Brushes<br>&#9744; Top Wheel Post<br>&#9744; Triple Foamers</p>",   // Monday
        "<h5 class='card-title'>Tuesday Cleaning</h5><p>&#9744; Tire Brush<br>&#9744; Foaming Rainbars<br>&#9744; Low pH Foamers</p>",  // Tuesday
        "<h5 class='card-title'>Wednesday Cleaning</h5><p>&#9744; Petit Arms<br>&#9744; Petit Photo Eyes<br>&#9744; Petit Arm Nozzles<br>&#9744; 1st Gyro Set Brushes<br>&#9744; 1st Gyro Set Frame + Nozzles<br>&#9744; Walls 2nd 1/3</p>",// Wednesday
        "<h5 class='card-title'>Thursday Cleaning</h5><p>&#9744; 2nd Set Gyro Brushes<br>&#9744; 2nd Set Gyro Frame + Nozzles<br>&#9744; Walls 3rd 1/3</p>", // Thursday
        "<h5 class='card-title'>Friday Cleaning</h5><p>&#9744; Van Brush<br>&#9744; LSW Brush<br>&#9744; LSW Nozzles<br>&#9744; Drying Arches<br>&#9744; Drying Foamers</p>",   // Friday
        "<h5 class='card-title'>Saturday Cleaning</h5><p>&#9744; Blower Housings<br>&#9744; Blower Arches<br>&#9744; Tire Shine<br>&#9744; Tire Shine Guards</p>"  // Saturday
    ];

    var today = new Date();
    var dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday

    var messageElement = document.getElementById("cleaningList");
    messageElement.innerHTML = '<div class="card-body">' + messages[dayOfWeek] + '</div>';
}

updateMessage(); // Call the function to set the message when the page loads
console.log('Inserted cleaning div');
