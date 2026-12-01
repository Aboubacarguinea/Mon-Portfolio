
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

    // ANIMATION DES SECTIONS
    const sections = document.querySelectorAll("section");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        });

        sections.forEach((section) => {
            section.classList.add("apparition");
            observer.observe(section);
        });
    }

    // TEXTE DES MÉTIERS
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

 
    // ===== MINI QUIZ INTELLIGENCE ARTIFICIELLE =====

    const questionsIA = [
        {
            question: "Question 1 : Que signifie IA ?",
            reponses: [
                "Internet automatique",
                "Intelligence artificielle",
                "Informatique avancée"
            ],
            correcte: 1
        },
        {
            question: "Question 2 : À quoi sert l'IA ?",
            reponses: [
                "À résoudre certains problèmes",
                "À remplacer Internet",
                "À éteindre les ordinateurs"
            ],
            correcte: 0
        },
        {
            question: "Question 3 : Quel outil utilise l'IA ?",
            reponses: [
                "Une calculatrice classique",
                "Un clavier",
                "ChatGPT"
            ],
            correcte: 2
        }
    ];

    const questionElement = document.getElementById("question");
    const reponsesElement = document.getElementById("reponses");
    const resultatElement = document.getElementById("resultat-quiz");
    const suivantButton = document.getElementById("question-suivante");

    if (questionElement && reponsesElement && resultatElement && suivantButton) {

        let indexQuestion = 0;
        let scoreIA = 0;
        let termine = false;

        function afficherQuestion() {
            const q = questionsIA[indexQuestion];

            questionElement.textContent = q.question;
            reponsesElement.innerHTML = "";
            resultatElement.textContent = "";
            suivantButton.hidden = true;

            q.reponses.forEach((reponse, index) => {
                const bouton = document.createElement("button");

                bouton.className = "reponse";
                bouton.textContent = reponse;

                bouton.addEventListener("click", function () {
                    const boutons = reponsesElement.querySelectorAll("button");

                    boutons.forEach(b => b.disabled = true);

                    if (index === q.correcte) {
                        scoreIA++;
                        resultatElement.textContent = "✅ Bonne réponse !";
                    } else {
                        resultatElement.textContent =
                            "❌ Bonne réponse : " + q.reponses[q.correcte];
                    }

                    suivantButton.hidden = false;
                    suivantButton.textContent =
                        indexQuestion === questionsIA.length - 1
                        ? "Voir mon résultat"
                        : "Question suivante";
                });

                reponsesElement.appendChild(bouton);
            });
        }

        suivantButton.addEventListener("click", function () {

            if (termine) {
                indexQuestion = 0;
                scoreIA = 0;
                termine = false;
                afficherQuestion();
                return;
            }

            if (indexQuestion < questionsIA.length - 1) {
                indexQuestion++;
                afficherQuestion();
            } else {
                termine = true;
                questionElement.textContent = "🎉 Quiz terminé !";
                reponsesElement.innerHTML = "";
                resultatElement.textContent =
                    "Ton score : " + scoreIA + " / " + questionsIA.length;
                suivantButton.textContent = "Recommencer";
            }
        });

        afficherQuestion();
    }


});
