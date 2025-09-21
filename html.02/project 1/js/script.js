document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('main input');

    // Animate placeholder text
    const placeholderText = [
        'Search for restaurant, cuisine or a dish',
        'E.g., Pizza, Sushi, Burgers...',
        'Find the best food near you...'
    ];
    let placeholderIndex = 0;

    function changePlaceholder() {
        searchInput.setAttribute('placeholder', placeholderText[placeholderIndex]);
        placeholderIndex = (placeholderIndex + 1) % placeholderText.length;
    }

    setInterval(changePlaceholder, 3000); // Change placeholder every 3 seconds

    // Add focus effect to input
    searchInput.addEventListener('focus', function() {
        this.style.backgroundColor = '#fff';
        this.style.color = '#333';
    });

    searchInput.addEventListener('blur', function() {
        this.style.backgroundColor = '';
        this.style.color = '';
    });
});
