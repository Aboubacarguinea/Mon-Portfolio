
document.addEventListener("DOMContentLoaded", function () {

    // BOUTON ME SALUER
    const saluerButton = document.getElementById("saluer");

    if (saluerButton) {
        saluerButton.addEventListener("click", function () {
            alert("Bienvenue sur mon portfolio ! Je suis Aboubacar Camara.");
        });
    }

    // MODE SOMBRE
    const darkMode = document.getElementById("darkMode");

    if (darkMode) {

        // Récupérer le thème enregistré
        const themeEnregistre = localStorage.getItem("portfolio-theme");

        if (themeEnregistre === "dark") {
            document.body.classList.add("mode-sombre");
            darkMode.textContent = "☀️ Mode clair";
        } else {
            document.body.classList.remove("mode-sombre");
            darkMode.textContent = "🌙 Mode sombre";
        }

        // Changer le thème au clic
        darkMode.addEventListener("click", function () {

            document.body.classList.toggle("mode-sombre");

            const sombre = document.body.classList.contains("mode-sombre");

            if (sombre) {
                darkMode.textContent = "☀️ Mode clair";
                localStorage.setItem("portfolio-theme", "dark");
            } else {
                darkMode.textContent = "🌙 Mode sombre";
                localStorage.setItem("portfolio-theme", "light");
            }

            
const titre = document.querySelector(".hero h1");

if (titre) {
    titre.style.opacity = "0";

    setTimeout(() => {
        titre.style.transition = "opacity 1.5s ease";
        titre.style.opacity = "1";
    }, 300);
}

        });
    }

});


const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
});

sections.forEach((section) => {
    section.classList.add("apparition");
    observer.observe(section);
});


const boutonHaut = document.getElementById("haut-page");

if (boutonHaut) {
    window.addEventListener("scroll", () => {
        boutonHaut.style.display =
            window.scrollY > 300 ? "block" : "none";
    });

    boutonHaut.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

function afficherHeure() {
    const horloge = document.getElementById("horloge");

    if (horloge) {
        const maintenant = new Date();

        horloge.textContent = maintenant.toLocaleTimeString("fr-FR");
    }
}

afficherHeure();
setInterval(afficherHeure, 1000);

function afficherHeure() {
    const horloge = document.getElementById("horloge");

    if (horloge) {
        const maintenant = new Date();
        horloge.textContent =
            maintenant.toLocaleTimeString("fr-FR");
    }
}

afficherHeure();
setInterval(afficherHeure, 1000);


const metiers = [
    "Développement web",
    "Intelligence artificielle",
    "Informatique",
    "Commerce international"
];

let indexMetier = 0;

const texteMetier = document.getElementById("texte-metier");

if (texteMetier) {
    setInterval(() => {
        indexMetier = (indexMetier + 1) % metiers.length;

        texteMetier.style.opacity = "0";

        setTimeout(() => {
            texteMetier.textContent = metiers[indexMetier];
            texteMetier.style.opacity = "1";
        }, 500);

    }, 2500);
}
