document.addEventListener("DOMContentLoaded", function () {

    const stars = document.getElementById("stars");

    // Create stars
    for (let i = 0; i < 130; i++) {
        const star = document.createElement("span");
        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 3 + "s";
        stars.appendChild(star);
    }

    const solarSystem = document.querySelector(".solar-system");

    const planetName = document.getElementById("planetName");
    const planetDescription = document.getElementById("planetDescription");

    solarSystem.addEventListener("click", function (event) {

        const planet = event.target.closest(".planet");

        if (!planet) return;

        planetName.textContent = planet.dataset.name;
        planetDescription.textContent = planet.dataset.info;

        document.querySelectorAll(".planet").forEach(function (item) {
            item.classList.remove("selected");
        });

        planet.classList.add("selected");

    });

});