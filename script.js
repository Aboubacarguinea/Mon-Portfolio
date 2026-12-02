
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. BOUTON RETOUR EN HAUT
    // =====================================

    const retourHaut = document.getElementById("retour-haut");

    if (retourHaut) {

        function afficherRetourHaut() {
            retourHaut.style.display =
                window.scrollY > 300 ? "block" : "none";
        }

        afficherRetourHaut();

        window.addEventListener("scroll", afficherRetourHaut);

        retourHaut.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }


    // =====================================
    // 2. MODE SOMBRE ET MODE CLAIR
    // =====================================

    const darkMode = document.getElementById("darkMode");

    // Restaurer le thème enregistré
    const themeEnregistre = localStorage.getItem("theme");

    if (themeEnregistre === "dark") {
        document.body.classList.add("mode-sombre");
    } else {
        document.body.classList.remove("mode-sombre");
    }

    if (darkMode) {

        // Afficher le bon texte du bouton
        darkMode.textContent =
            document.body.classList.contains("mode-sombre")
                ? "☀️ Mode clair"
                : "🌙 Mode sombre";

        darkMode.addEventListener("click", function () {

            document.body.classList.toggle("mode-sombre");

            const sombre =
                document.body.classList.contains("mode-sombre");

            darkMode.textContent = sombre
                ? "☀️ Mode clair"
                : "🌙 Mode sombre";

            // Enregistrer le choix
            localStorage.setItem(
                "theme",
                sombre ? "dark" : "light"
            );

        });
    }


    // =====================================
    // 3. BOUTON ME SALUER
    // =====================================

    const saluerButton = document.getElementById("saluer");

    if (saluerButton) {

        saluerButton.addEventListener("click", function () {

            alert(
                "Bienvenue sur mon portfolio ! Je suis Aboubacar Camara."
            );

        });
    }


    // =====================================
    // 4. HORLOGE
    // =====================================

    const horloge = document.getElementById("horloge");

    if (horloge) {

        function afficherHeure() {

            const maintenant = new Date();

            horloge.textContent =
                maintenant.toLocaleTimeString("fr-FR");

        }

        afficherHeure();

        setInterval(afficherHeure, 1000);
    }

});
