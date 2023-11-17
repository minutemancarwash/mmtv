
document.addEventListener('DOMContentLoaded', function() {
    var gridItems = document.querySelectorAll('.grid-item');
    var currentIndex = 0;

    function showCurrentItem() {
        gridItems.forEach(function(item, index) {
            item.classList.add('hidden');
            if(index === currentIndex) {
                item.classList.add('visible');
                item.classList.remove('hidden');
            }
        });
    }

    function moveToNextItem() {
        currentIndex = (currentIndex + 1) % gridItems.length;
        showCurrentItem();
    }

    // Initially show the first item
    showCurrentItem();

    // Change item every 10 seconds
    setInterval(moveToNextItem, 10000);
});

