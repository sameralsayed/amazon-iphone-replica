$(document).ready(function() {
    // Back to top button
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('#backToTopBtn').removeClass('d-none');
        } else {
            $('#backToTopBtn').addClass('d-none');
        }
    });
    
    $('#backToTopBtn').click(function() {
        $('html, body').animate({ scrollTop: 0 }, 500);
    });
    
    // Add to cart simulation
    $('#addToCartBtn').click(function() {
        alert('Added to cart! (This is a simulation)');
    });
});