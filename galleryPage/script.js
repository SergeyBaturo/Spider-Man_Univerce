document.addEventListener('DOMContentLoaded', () => {
    const filterControls = document.querySelector('.filter-controls');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterButtons = document.querySelectorAll('.filter-controls .button');

    filterControls.addEventListener('click', (event) => {
        const button = event.target.closest('.button');
        if (button) {
            const filterValue = button.getAttribute('data-filter');
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block'; 
                } else {
                    item.style.display = 'none';
                }
            });
        }
    });
});