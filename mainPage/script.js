const slides = document.querySelector('.slides');

console.log(slides);

 const slideCount = document.querySelectorAll('.slide').length;

 console.log(slideCount);

const prevButton = document.querySelector('.prev');
console.log(prevButton);
const nextButton = document.querySelector('.next');
console.log(nextButton);
const slider = document.querySelector('.slider');
console.log(slider);

let currentIndex = 0;
let autoPlayInterval;

function goToSlide(index) {
    if (index < 0) {
        index = slideCount - 1;
    } else if (index >= slideCount) {
        index = 0;
    }

     currentIndex = index;
    slides.style.transform = `translateX(${-index * 100}%)`;
}

prevButton.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
});

nextButton.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
});

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 4000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

startAutoPlay();

slider.addEventListener('mouseenter', stopAutoPlay);

slider.addEventListener('mouseleave', startAutoPlay);