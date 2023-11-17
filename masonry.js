    // Initialize Masonry
    var elem = document.querySelector('.card-columns');
    var msnry = new Masonry(elem, {
      // options
      itemSelector: '.card',
      columnWidth: 200,
      gutter: 10
    });

