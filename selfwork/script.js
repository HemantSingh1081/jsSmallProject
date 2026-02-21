// Simple JavaScript for interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Add to cart button functionality
    const addToCartBtn = document.querySelector('.btn-add-to-cart');
    const cartNotification = document.querySelector('.cart-notification');
    
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            // Show notification
            cartNotification.style.display = 'flex';
            
            // Hide notification after 3 seconds
            setTimeout(() => {
                cartNotification.style.display = 'none';
            }, 3000);
        });
    }
    
    // Buy Now button functionality
    const buyNowBtn = document.querySelector('.btn-buy-now');
    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            alert('Thank you for your purchase! You will be redirected to payment.');
        });
    }
    
    // Color selection
    const colorOptions = document.querySelectorAll('.color-option');
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all
            colorOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked
            this.classList.add('active');
        });
    });
    
    // View buttons for similar products
    const viewButtons = document.querySelectorAll('.btn-view');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productName = this.parentElement.querySelector('h4').textContent;
            alert(`Viewing details for: ${productName}`);
        });
    });
});