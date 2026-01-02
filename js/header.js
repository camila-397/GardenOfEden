const header = document.querySelector('header');
window.addEventListener('scroll', function () {
    header.classList.toggle('active', this.window.scrollY > 0);
})


const bars = document.getElementById("bars");
const nav = document.querySelector("nav");

bars.addEventListener("click", function (e) {
    e.stopPropagation();
    nav.classList.toggle("mostrar_menu");
});

document.addEventListener("click", function (e) {
    if (!nav.contains(e.target) && !bars.contains(e.target)) {
        nav.classList.remove("mostrar_menu");
    }
});