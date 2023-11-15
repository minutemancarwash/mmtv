    function updateMessage() {
        var messages = [
            "<h5>Sunday Cleaning</h5><p>Entry Arch<br>Presoak Arch<br>Presoak Foamers<br>High Speed Doors<br>1st 1/3 of Walls",   // Sunday
            "<h5>Monday Cleaning</h5><p>Top Wheel Brushes<br>Top Wheel Post<br>Triple Foamers",   // Monday
            "<h5>Tuesday Cleaning</h5><p>Tire Brush<br>Foaming Rainbars<br>Low pH Foamers",  // Tuesday
            "<h5>Wednesday Cleaning</h5><p>Petit Arms<br>Petit Photo Eyes + Nozzles<br>1st Gyro Set Brushes + Frame<br>Walls 2nd 1/3</p>",// Wednesday
            "<h5>Thursday Cleaning</h5><p>2nd Set Gyro Brushes + Frame + Nozzles<br>Walls 3rd 1/3", // Thursday
            "<h5>Friday Cleaning</h5><p>Van Brush<br>LSW Brush<br>Nozzles<br>Drying Arches<br>Drying Foamers",   // Friday
            "<h5>Saturday Cleaning</h5><p>Blower Housings<br>Blower Arches<br>Tire Shine + Guards"  // Saturday
        ];

        var today = new Date();
        var dayOfWeek = today.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday

        var messageElement = document.getElementById("cleaningList");
        messageElement.innerHTML = messages[dayOfWeek];
    }

    updateMessage(); // Call the function to set the message when the page loads