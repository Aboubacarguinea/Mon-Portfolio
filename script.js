document.addEventListener("DOMContentLoaded", function () {

    // 1. BOUTON RETOUR EN HAUT

    const retourHaut = document.getElementById("retour-haut");

    if (retourHaut) {

        function afficherRetourHaut() {

            retourHaut.style.display =
                window.scrollY > 300 ? "block" : "none";

        }

        window.addEventListener("scroll", afficherRetourHaut);

        retourHaut.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

        afficherRetourHaut();
    }

    // Les autres fonctionnalités restent ici :
    // 2. Me saluer
    // 3. Mode sombre
    // 4. Quiz IA
    // 5. Horloge
    // 6. Texte animé

});
    // 1. ASSISTANT IA INTERACTIF

    const questionIA = document.getElementById("question-ia");
    const boutonIA = document.getElementById("bouton-ia");
    const reponseIA = document.getElementById("reponse-ia");

    if (questionIA && boutonIA && reponseIA) {

        function repondreIA() {

            const question = questionIA.value.toLowerCase().trim();

            if (question === "") {
                reponseIA.textContent = "Écris d'abord une question !";
                return;
            }

            let reponse = "";

            if (question.includes("arabe") && question.includes("bonjour")) {
                reponse = "En arabe, bonjour se dit : مرحباً (Marhaban). 👋";
            }
            else if (question.includes("arabe") && question.includes("merci")) {
                reponse = "En arabe, merci se dit : شكراً (Shukran). 😊";
            }
            else if (
                question.includes("arabe") &&
                (question.includes("ça va") || question.includes("ca va"))
            ) {
                reponse = "En arabe, on dit : كيف حالك؟\nPrononciation : Kayfa haluka ?\nTraduction : Comment vas-tu ?";
            }
            else if (question.includes("bonjour") || question.includes("salut")) {
                reponse = "Bonjour ! 👋 Bienvenue dans mon assistant IA.";
            }
            else if (
                question.includes("intelligence artificielle") ||
                question === "ia" ||
                question.includes(" ia ")
            ) {
                reponse = "L'intelligence artificielle permet aux machines de réaliser des tâches nécessitant normalement l'intelligence humaine.";
            }
            else if (question.includes("machine learning")) {
                reponse = "Le Machine Learning permet aux machines d'apprendre à partir des données.";
            }
            else if (question.includes("python")) {
                reponse = "Python est un langage de programmation très utilisé dans l'intelligence artificielle.";
            }
            else if (question.includes("chatgpt")) {
                reponse = "ChatGPT est un outil d'intelligence artificielle capable de comprendre des questions et de générer des réponses.";
            }
            else if (question.includes("robot")) {
                reponse = "Un robot est une machine programmable qui peut effectuer différentes tâches automatiquement.";
            }
            else if (question.includes("merci")) {
                reponse = "Avec plaisir ! 😊 Continue à apprendre l'intelligence artificielle.";
            }
            else if (question.includes("apprendre")) {
                reponse = "Commence par apprendre Python, puis découvre l'analyse de données et le Machine Learning.";
            }
            else {
                reponse = "Je ne connais pas encore cette réponse. Essaie : IA, Python, Machine Learning, ChatGPT ou Robot.";
            }

            reponseIA.textContent = reponse;
        }

        boutonIA.addEventListener("click", repondreIA);

        questionIA.addEventListener("keydown", function(event) {
            if (event.key === "Enter") {
                repondreIA();
            }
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

        function actualiserBouton() {
            darkMode.textContent =
                document.body.classList.contains("mode-sombre")
                    ? "☀️ Mode clair"
                    : "🌙 Mode sombre";
        }

        try {
            if (localStorage.getItem("portfolio-theme") === "dark") {
                document.body.classList.add("mode-sombre");
            }
        } catch (erreur) {
            console.log("Stockage du thème indisponible.");
        }

        actualiserBouton();

        darkMode.addEventListener("click", function () {

            document.body.classList.toggle("mode-sombre");

            const sombre =
                document.body.classList.contains("mode-sombre");

            try {
                localStorage.setItem(
                    "portfolio-theme",
                    sombre ? "dark" : "light"
                );
            } catch (erreur) {
                console.log("Impossible d'enregistrer le thème.");
            }

            actualiserBouton();
        });
    }


    // 4. QUIZ SUR L'INTELLIGENCE ARTIFICIELLE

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
                "Question " + (numero + 1) + " sur " + questions.length;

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

                questionElement.textContent = "🎓 Quiz terminé !";

                reponsesElement.innerHTML = "";
                resultatElement.textContent = "";

                progressionElement.textContent =
                    questions.length + " questions terminées";

                scoreElement.textContent =
                    "🏆 Votre score : " + score + " / " + questions.length;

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

// AFFICHER LA PREMIÈRE QUESTION
afficherQuestion();

} // FIN DU QUIZ
    // 5. HORLOGE

    const horloge = document.getElementById("horloge");

    if (horloge) {

        function actualiserHorloge() {

            const maintenant = new Date();

            horloge.textContent =
                maintenant.toLocaleTimeString("fr-FR");
        }

        actualiserHorloge();

        setInterval(actualiserHorloge, 1000);
    }


    // 6. TEXTE ANIMÉ

    const texteMetier = document.getElementById("texte-metier");

    if (texteMetier) {

        const metiers = [
            "Développement web",
            "Intelligence artificielle",
            "Technologies numériques",
            "Programmation informatique"
        ];

        let indexMetier = 0;

        setInterval(function () {

            indexMetier =
                (indexMetier + 1) % metiers.length;

            texteMetier.textContent = metiers[indexMetier];

        }, 3000);
    }

});
// FIN DU SCRIPT
