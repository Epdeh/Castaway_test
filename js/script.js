const hamburger = document.querySelector('.hamburger'),
    menu = document.querySelector('.menu');
closeElem = document.querySelector('.menu_close');

hamburger.addEventListener('click', () => {
    menu.classList.add('active');
});


closeElem.addEventListener('click', () => {
    menu.classList.remove('active');
});



const episodeBtn = document.querySelector(".epis");
const episode_drop = document.querySelector(".header_nav_desc");


episodeBtn.addEventListener("click", (event) => {
    event.preventDefault()
    episode_drop.classList.toggle("active");

});


const dropdown = document.querySelector(".epis");
const arrow = document.querySelector("#svg");

dropdown.addEventListener("click", () => {
    arrow.classList.toggle("arrow_rotate");
});

