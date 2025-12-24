// JavaScript
const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 1;
let itemWidth = 0;

function updateItemWidth() {
    itemWidth = items[0].getBoundingClientRect().width + 30;
}

updateItemWidth();

function setPosition() {
    track.style.transform = `translateX(${-(index * itemWidth)}px)`;
}

function updateActive() {
    items.forEach(i => i.classList.remove('active'));

    let center = index + 1;  // 3枚表示の中央

    if (center >= items.length) center = 1;
    if (center <= 0) center = items.length - 2;

    items[center].classList.add('active');
}

track.style.transition = "none";
setPosition();
updateActive();
requestAnimationFrame(() => {
    track.style.transition = "transform 1s ease";
});

function moveNext() {
    index++;
    setPosition();
    updateActive();

    if (index === items.length - 1) {
        setTimeout(() => {
            track.style.transition = "none";
            index = 1;
            setPosition();
            updateActive();
            requestAnimationFrame(() => {
                track.style.transition = "transform 1s ease";
            });
        }, 500);
    }
}

function movePrev() {
    index--;
    setPosition();
    updateActive();

    if (index === 0) {
        setTimeout(() => {
            track.style.transition = "none";
            index = items.length - 2;
            setPosition();
            updateActive();
            requestAnimationFrame(() => {
                track.style.transition = "transform 1s ease";
            });
        }, 500);
    }
}

next.addEventListener('click', () => moveNext());
prev.addEventListener('click', () => movePrev());

let auto = setInterval(moveNext, 2500);

window.addEventListener('resize', () => {
    const old = itemWidth;
    updateItemWidth();
    if (old !== itemWidth) {
        track.style.transition = "none";
        setPosition();
        requestAnimationFrame(() => {
            track.style.transition = "transform 1s ease";
        });
    }
});

window.addEventListener("load", () => {
    updateItemWidth();
    track.style.transition = "none";
    setPosition();
    requestAnimationFrame(() => {
        track.style.transition = "transform 1s ease";
    });
});