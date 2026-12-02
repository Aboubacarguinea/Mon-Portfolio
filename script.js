
document.addEventListener("DOMContentLoaded", function () {

    // 1. BOUTON RETOUR EN HAUT
    const retourHaut = document.getElementById("retour-haut");

    if (retourHaut) {
        retourHaut.style.display = "none";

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


    // 3. MODE SOMBRE ET MODE CLAIR
    const darkMode = document.getElementById("darkMode");

    if (darkMode) {

        let theme = "light";

        try {
            theme = localStorage.getItem("portfolio-theme") || "light";
        } catch (error) {
            console.warn("Stockage du thème indisponible.");
        }

        document.body.classList.toggle(
            "mode-sombre",
            theme === "dark"
        );

        darkMode.textContent =
            theme === "dark" ? "☀️ Mode clair" : "🌙 Mode sombre";

        darkMode.addEventListener("click", function () {

            document.body.classList.toggle("mode-sombre");

            const sombre =
                document.body.classList.contains("mode-sombre");

            darkMode.textContent =
                sombre ? "☀️ Mode clair" : "🌙 Mode sombre";

            try {
                localStorage.setItem(
                    "portfolio-theme",
                    sombre ? "dark" : "light"
                );
            } catch (error) {
                console.warn("Impossible d'enregistrer le thème.");
            }
        });
    }


    // 4. HORLOGE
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


    // 5. ANIMATION DES MÉTIERS
    const texteMetier = document.getElementById("texte-metier");

    if (texteMetier) {

        const metiers = [
            "Développement web",
            "Intelligence artificielle",
            "Technologies numériques",
            "Développement informatique"
        ];

        let indexMetier = 0;

        setInterval(function () {
            indexMetier =
                (indexMetier + 1) % metiers.length;

            texteMetier.textContent = metiers[indexMetier];

        }, 3000);
    }


    // 6. QUIZ SUR L'INTELLIGENCE ARTIFICIELLE
    const questions = [
        {
            question: "Que signifie IA ?",
            reponses: [
                "Internet automatique",
                "Intelligence artificielle",
                "Informatique avancée"
            ],
            correcte: 1
        },
        {
            question: "Quel est le rôle de l'IA ?",
            reponses: [
                "Aider les machines à réaliser des tâches intelligentes",
                "Uniquement jouer aux jeux",
                "Remplacer Internet"
            ],
            correcte: 0
        },
        {
            question: "Qu'est-ce que le Machine Learning ?",
            reponses: [
                "Un ordinateur portable",
                "Une méthode permettant aux machines d'apprendre à partir des données",
                "Un réseau social"
            ],
            correcte: 1
        },
        {
            question: "Quel outil utilise l'IA pour générer du texte ?",
            reponses: [
                "ChatGPT",
                "Une calculatrice simple",
                "Un clavier"
            ],
            correcte: 0
        },
        {
            question: "Dans quels domaines utilise-t-on l'IA ?",
            reponses: [
                "Seulement dans les jeux",
                "Seulement dans les écoles",
                "La médecine, l'éducation, le commerce et l'industrie"
            ],
            correcte: 2
        }
    ];

    const questionElement = document.getElementById("question");
    const reponsesElement = document.getElementById("reponses");
    const resultatElement = document.getElementById("resultat-quiz");
    const progressionElement = document.getElementById("progression");
    const suivantButton = document.getElementById("suivant");
    const scoreElement = document.getElementById("score-final");
    const recommencerButton = document.getElementById("recommencer");


    if (
        questionElement &&
        reponsesElement &&
        resultatElement &&
        progressionElement &&
        suivantButton &&
        scoreElement &&
        recommencerButton
    ) {

        let numero = 0;
        let score = 0;
        let repondu = false;

        function afficherQuestion() {

            repondu = false;

            const q = questions[numero];

            questionElement.textContent =
                "Question " + (numero + 1) + " : " + q.question;

            progressionElement.textContent =
                "Question " + (numero + 1) +
                " sur " + questions.length;

            resultatElement.textContent = "";
            scoreElement.textContent = "";

            suivantButton.disabled = true;
            suivantButton.hidden = false;

            recommencerButton.hidden = true;

            reponsesElement.innerHTML = "";

            q.reponses.forEach(function (reponse, index) {

                const bouton = document.createElement("button");

                bouton.type = "button";
                bouton.textContent = reponse;
                bouton.className = "reponse";

                bouton.addEventListener("click", function () {

                    if (repondu) return;

                    repondu = true;

                    const boutons =
                        reponsesElement.querySelectorAll("button");

                    boutons.forEach(function (b) {
                        b.disabled = true;
                    });

                    if (index === q.correcte) {

                        score++;

                        resultatElement.textContent =
                            "🎉 Bravo ! Bonne réponse.";

                        resultatElement.style.color = "green";

                    } else {

                        resultatElement.textContent =
                            "❌ Mauvaise réponse. La bonne réponse est : " +
                            q.reponses[q.correcte];

                        resultatElement.style.color = "red";
                    }

                    suivantButton.disabled = false;
                });

                reponsesElement.appendChild(bouton);
            });

            suivantButton.textContent =
                numero === questions.length - 1
                    ? "Voir mon résultat"
                    : "Question suivante →";
        }


        // QUESTION SUIVANTE
        suivantButton.addEventListener("click", function () {

            if (!repondu) return;

            numero++;

            if (numero < questions.length) {

                afficherQuestion();

            } else {

                questionElement.textContent =
                    "🎓 Félicitations ! Quiz terminé.";

                reponsesElement.innerHTML = "";

                resultatElement.textContent = "";

                progressionElement.textContent =
                    questions.length + " questions terminées";

                scoreElement.textContent =
                    "🏆 Votre score : " + score +
                    " / " + questions.length;

                suivantButton.hidden = true;

                recommencerButton.hidden = false;
            }
        });


        // RECOMMENCER LE QUIZ
        recommencerButton.addEventListener("click", function () {

            numero = 0;
            score = 0;

            afficherQuestion();
        });


        // LANCEMENT DU QUIZ
        recommencerButton.hidden = true;

        afficherQuestion();
    }

});
