
document.addEventListener("DOMContentLoaded", function () {

    // 1. BOUTON RETOUR EN HAUT
    const retourHaut = document.getElementById("retour-haut");

    if (retourHaut) {
        window.addEventListener("scroll", function () {
            retourHaut.style.display =
                window.scrollY > 300 ? "block" : "none";
        });

        retourHaut.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // 2. BOUTON ME SALUER
    const saluerButton = document.getElementById("saluer");

    if (saluerButton) {
        saluerButton.addEventListener("click", function () {
            alert("Bienvenue sur mon portfolio ! Je suis Aboubacar Camara.");
        });
    }

    // 3. MODE SOMBRE
    const darkMode = document.getElementById("darkMode");

    if (darkMode) {
        const themeEnregistre = localStorage.getItem("portfolio-theme");

        if (themeEnregistre === "dark") {
            document.body.classList.add("mode-sombre");
            darkMode.textContent = "☀️ Mode clair";
        } else {
            document.body.classList.remove("mode-sombre");
            darkMode.textContent = "🌙 Mode sombre";
        }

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
        });
    }

});


function verifierIA(bouton, correct) {

    const resultat = bouton.parentElement
        .querySelector(".resultat-ia");

    const boutons = bouton.parentElement
        .querySelectorAll("button");

    boutons.forEach(b => b.disabled = true);

    if (correct) {
        resultat.textContent = "🎉 Bravo ! Bonne réponse.";
        resultat.style.color = "green";
    } else {
        resultat.textContent =
            "❌ Mauvaise réponse. La bonne réponse est Intelligence artificielle.";
        resultat.style.color = "red";
    }
}


// QUIZ INTELLIGENCE ARTIFICIELLE

document.addEventListener("DOMContentLoaded", function () {

    const reponses = document.querySelectorAll("#reponses .reponse");
    const resultat = document.getElementById("resultat-quiz");

    reponses.forEach(function (bouton) {

        bouton.addEventListener("click", function () {

            const correct = this.dataset.correct === "true";

            reponses.forEach(function (b) {
                b.disabled = true;
            });

            if (correct) {
                resultat.textContent = "🎉 Bravo ! Bonne réponse.";
                resultat.style.color = "green";
            } else {
                resultat.textContent =
                    "❌ Mauvaise réponse. La bonne réponse est Intelligence artificielle.";
                resultat.style.color = "red";
            }

        });

    });

});
