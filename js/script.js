// Включаем анимации после загрузки страницы
document.addEventListener("DOMContentLoaded", function () {

    document.body.classList.add("js-enabled");

    // Элементы, которые будут плавно появляться
    const elements = document.querySelectorAll(
        "header, main h1, main .small-title, main p, main img, " +
        ".type-card, .skater-card, .skaters-heading, footer"
    );

    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    // Проверяем, какие элементы попали в область экрана
    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(function (element) {
        observer.observe(element);
    });


    // Создаём окно для увеличенной фотографии
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Закрыть">&times;</button>
        <img src="" alt="">
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");


    // Открываем фотографию при нажатии
    document.addEventListener("click", function (event) {

        const image = event.target.closest("main img");

        if (image && !lightbox.contains(image)) {

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            lightbox.classList.add("active");
        }

    });


    // Закрываем увеличенную фотографию
    function closeLightbox() {
        lightbox.classList.remove("active");
    }

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

    // Закрытие клавишей Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });

});
