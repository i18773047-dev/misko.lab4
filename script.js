// Додає анімацію при скролі
const elements = document.querySelectorAll(".scroll-anim");

function showOnScroll() {
    const trigger = window.innerHeight - 150;

    elements.forEach(el => {
        const pos = el.getBoundingClientRect().top;

        if (pos < trigger) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showOnScroll);
showOnScroll();
// показ кнопки вгору
window.addEventListener("scroll", () => {
    const up = document.getElementById("upButton");
    if (window.scrollY > 200) up.style.display = "block";
    else up.style.display = "none";
});