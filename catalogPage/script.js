document.addEventListener('DOMContentLoaded', () => {
    const categoryFilter = document.getElementById('categoryFilter'); // Фильтрация по категории (первый select)
    const sortSelect = document.getElementById('sortSelect'); // Сортировка по цене (второй select)
    const productGrid = document.querySelector('.product-grid-full');
    const productCards = Array.from(productGrid.querySelectorAll('.product-card'));

    categoryFilter.id = 'categoryFilter';
    sortSelect.id = 'sortSelect';

    function updateGrid() {
        const selectedCategory = categoryFilter.value;
        let filteredCards = productCards.filter(card => {
            const itemCategory = card.getAttribute('data-category');
            return selectedCategory === 'Все' || itemCategory === selectedCategory;
        });

        const sortCriteria = sortSelect.value;
        filteredCards.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price'));
            const priceB = parseInt(b.getAttribute('data-price'));
            if (sortCriteria === 'Сначала дешевые') {
                return priceA - priceB;
            } else if (sortCriteria === 'Сначала дорогие') {
                return priceB - priceA;
            } else {
                return 0; // По популярности/без изменений
            }
        });

        productGrid.innerHTML = '';
        filteredCards.forEach(card => {
            productGrid.appendChild(card);
        });
    }

     categoryFilter.addEventListener('change', updateGrid);

    sortSelect.addEventListener('change', updateGrid);

    updateGrid();
});