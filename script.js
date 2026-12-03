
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
    
// 1. ASSISTANT IA INTERACTIF

const questionIA = document.getElementById("question-ia");
const boutonIA = document.getElementById("bouton-ia");
const reponseIA = document.getElementById("reponse-ia");
    
    // RESTAURER L'HISTORIQUE

const historiqueSauvegarde =
    localStorage.getItem("historiqueIA");

const historiqueElement =
    document.getElementById("historique-ia");

if (historiqueSauvegarde && historiqueElement) {
    historiqueElement.innerHTML = historiqueSauvegarde;
}

if (questionIA && boutonIA && reponseIA) {

    function repondreIA() {

        const question = questionIA.value.toLowerCase().trim();

        if (question === "") {
            reponseIA.textContent = "Écris d'abord une question ! 😊";
            return;
        }

        let reponse = "";

       
        // TRADUCTIONS : PRIORITÉ AUX DEMANDES DE LANGUE

        if (question.includes("arabe") && question.includes("bonjour")) {
            reponse = "Bonjour en arabe : مرحباً (Marhaban). 👋";
        }

        else if (question.includes("arabe") && question.includes("merci")) {
            reponse = "Merci en arabe : شكراً (Shukran). 😊";
        }

        else if (question.includes("arabe") && question.includes("au revoir")) {
            reponse = "Au revoir en arabe : مع السلامة (Ma'a salama).";
        }

        else if (question.includes("chinois") && question.includes("bonjour")) {
            reponse = "Bonjour en chinois : 你好 (Nǐ hǎo). 🇨🇳";
        }

        else if (question.includes("chinois") && question.includes("merci")) {
            reponse = "Merci en chinois : 谢谢 (Xièxie).";
        }

        else if (question.includes("chinois") && question.includes("au revoir")) {
            reponse = "Au revoir en chinois : 再见 (Zàijiàn).";
        }

        else if (question.includes("anglais") && question.includes("bonjour")) {
            reponse = "Bonjour en anglais : Hello ! 👋";
        }

        else if (question.includes("anglais") && question.includes("merci")) {
            reponse = "Merci en anglais : Thank you !";
        }

        else if (question.includes("anglais") && question.includes("au revoir")) {
            reponse = "Au revoir en anglais : Goodbye !";
        }

        // SALUTATIONS ET CONVERSATIONS

        else if (
            question.includes("bonjour") ||
            question.includes("salut") ||
            question.includes("bonsoir")
        ) {
            reponse = "Bonjour ! 👋 Bienvenue dans mon assistant intelligent. Comment puis-je t'aider ?";
        }

        else if (
            question.includes("comment vas-tu") ||
            question.includes("comment ça va") ||
            question.includes("comment ca va")
        ) {
            reponse = "Je vais très bien, merci ! 😊 Et toi, comment vas-tu ?";
        }

        else if (question.includes("qui es-tu") || question.includes("ton nom")) {
            reponse = "Je suis l'assistant intelligent du portfolio d'Aboubacar Camara. 🤖";
        }

        else if (question.includes("merci")) {
            reponse = "Avec grand plaisir ! 😊 Continue à apprendre et à progresser.";
        }

        // INTELLIGENCE ARTIFICIELLE

        else if (
            question.includes("intelligence artificielle") ||
            question === "ia"
        ) {
            reponse = "L'intelligence artificielle (IA) est une technologie qui permet aux machines d'effectuer des tâches comme comprendre un texte, reconnaître des images et aider à résoudre des problèmes. 🤖";
        }

        else if (question.includes("machine learning")) {
            reponse = "Le Machine Learning (apprentissage automatique) est une branche de l'IA qui permet aux ordinateurs d'apprendre à partir des données.";
        }

        else if (question.includes("deep learning")) {
            reponse = "Le Deep Learning est une technique d'intelligence artificielle qui utilise des réseaux de neurones artificiels pour apprendre à partir de grandes quantités de données.";
        }

        else if (question.includes("chatgpt")) {
            reponse = "ChatGPT est un assistant conversationnel développé par OpenAI. Il peut comprendre des questions et générer des réponses, expliquer des concepts et aider à apprendre.";
        }

        else if (question.includes("réseau de neurones") || question.includes("reseau de neurones")) {
            reponse = "Un réseau de neurones artificiels est un modèle informatique inspiré du fonctionnement du cerveau humain. Il est utilisé notamment dans le Deep Learning.";
        }

        // PROGRAMMATION ET INFORMATIQUE

        else if (question.includes("html")) {
            reponse = "HTML est un langage de balisage utilisé pour structurer le contenu d'une page web : titres, paragraphes, images et liens.";
        }

        else if (question.includes("css")) {
            reponse = "CSS permet de personnaliser l'apparence d'un site web : couleurs, tailles, espaces, animations et mise en page.";
        }

        else if (question.includes("javascript")) {
            reponse = "JavaScript est un langage de programmation qui permet de rendre les sites web interactifs, par exemple avec des boutons, des quiz et des animations.";
        }

        else if (question.includes("python")) {
            reponse = "Python est un langage de programmation facile à apprendre et très utilisé dans l'intelligence artificielle, l'analyse de données et le développement informatique.";
        }

        else if (question.includes("programmation")) {
            reponse = "La programmation consiste à écrire des instructions que l'ordinateur peut exécuter. Pour débuter, tu peux apprendre HTML, CSS, JavaScript et Python.";
        }

        else if (question.includes("ordinateur")) {
            reponse = "Un ordinateur est une machine électronique capable de recevoir, traiter, stocker et transmettre des informations.";
        }

        else if (question.includes("site web") || question.includes("site internet")) {
            reponse = "Un site web est un ensemble de pages accessibles sur Internet. HTML structure les pages, CSS les présente et JavaScript ajoute des interactions.";
        }

        // INTERNET ET CYBERSÉCURITÉ

        else if (question.includes("cybersécurité") || question.includes("cybersecurite")) {
            reponse = "La cybersécurité consiste à protéger les ordinateurs, les réseaux et les données contre les attaques informatiques.";
        }

        else if (question.includes("mot de passe")) {
            reponse = "Utilise un mot de passe long et unique, active la double authentification et ne partage jamais tes codes confidentiels.";
        }

        else if (question.includes("internet")) {
            reponse = "Internet est un réseau mondial qui permet aux ordinateurs et aux appareils de communiquer et d'échanger des informations.";
        }

        else if (question.includes("virus informatique")) {
            reponse = "Un virus informatique est un programme malveillant qui peut infecter un appareil et endommager des fichiers ou perturber son fonctionnement.";
        }

        // TRADUCTION ARABE

        else if (question.includes("arabe") && question.includes("bonjour")) {
            reponse = "Bonjour en arabe : مرحباً (Marhaban). 👋";
        }

        else if (question.includes("arabe") && question.includes("merci")) {
            reponse = "Merci en arabe : شكراً (Shukran). 😊";
        }

        else if (question.includes("arabe") && question.includes("au revoir")) {
            reponse = "Au revoir en arabe : مع السلامة (Ma'a salama).";
        }

        else if (question.includes("arabe") && question.includes("comment vas-tu")) {
            reponse = "En arabe : كيف حالك؟\nPrononciation : Kayfa haluka ?\nTraduction : Comment vas-tu ?";
        }

        // TRADUCTION CHINOISE

        else if (question.includes("chinois") && question.includes("bonjour")) {
            reponse = "Bonjour en chinois : 你好 (Nǐ hǎo). 你好！👋";
        }

        else if (question.includes("chinois") && question.includes("merci")) {
            reponse = "Merci en chinois : 谢谢 (Xièxie).";
        }

        else if (question.includes("chinois") && question.includes("au revoir")) {
            reponse = "Au revoir en chinois : 再见 (Zàijiàn).";
        }

        else if (question.includes("chinois") && question.includes("comment vas-tu")) {
            reponse = "En chinois : 你好吗？\nPinyin : Nǐ hǎo ma ?\nTraduction : Comment vas-tu ?";
        }

        // TRADUCTION ANGLAISE

        else if (question.includes("anglais") && question.includes("bonjour")) {
            reponse = "Bonjour en anglais : Hello ! 👋";
        }

        else if (question.includes("anglais") && question.includes("merci")) {
            reponse = "Merci en anglais : Thank you !";
        }

        else if (question.includes("anglais") && question.includes("au revoir")) {
            reponse = "Au revoir en anglais : Goodbye !";
        }

        else if (question.includes("anglais") && question.includes("comment vas-tu")) {
            reponse = "En anglais : How are you ?";
        }

        // APPRENTISSAGE DES LANGUES

        else if (question.includes("apprendre le chinois")) {
            reponse = "Pour apprendre le chinois, commence par le Pinyin, les tons, les caractères simples et le vocabulaire quotidien. Entraîne-toi un peu chaque jour. 🇨🇳";
        }

        else if (question.includes("apprendre l'anglais") || question.includes("apprendre anglais")) {
            reponse = "Pour progresser en anglais, apprends du vocabulaire quotidien, écoute des conversations simples et pratique la prononciation chaque jour.";
        }

        else if (question.includes("apprendre l'arabe") || question.includes("apprendre arabe")) {
            reponse = "Pour apprendre l'arabe, commence par l'alphabet, la prononciation, les salutations et les expressions courantes.";
        }

        else if (question.includes("apprendre") || question.includes("débuter en informatique")) {
            reponse = "Pour débuter en informatique, apprends les bases de l'ordinateur, puis HTML, CSS, JavaScript et Python. Pratique régulièrement avec de petits projets.";
        }

        // TECHNOLOGIES ET CULTURE GÉNÉRALE

        else if (question.includes("robot")) {
            reponse = "Un robot est une machine programmable qui peut effectuer différentes tâches automatiquement. Certains robots utilisent l'intelligence artificielle.";
        }

        else if (question.includes("technologie")) {
            reponse = "La technologie utilise les connaissances scientifiques et techniques pour créer des outils, des machines et des solutions qui facilitent la vie quotidienne.";
        }

        else if (question.includes("innovation")) {
            reponse = "Une innovation est une nouvelle idée, méthode ou technologie qui apporte une amélioration ou une solution à un problème.";
        }

        else if (question.includes("chine")) {
            reponse = "La Chine est un pays reconnu pour ses avancées dans les domaines de l'intelligence artificielle, de la robotique, des télécommunications et des technologies numériques. 🇨🇳";
        }

        else if (question.includes("guinée") || question.includes("guinee")) {
            reponse = "La Guinée est un pays d'Afrique de l'Ouest dont la capitale est Conakry. 🇬🇳";
        }

        // RÉPONSE PAR DÉFAUT

        else {
            reponse = "Je ne connais pas encore cette réponse. 🤔 Essaie une question sur l'IA, Python, HTML, CSS, JavaScript, ChatGPT, la cybersécurité ou les langues.";
        }

       reponseIA.textContent = reponse;

// Ajouter la question et la réponse à l'historique
const historiqueIA = document.getElementById("historique-ia");

if (historiqueIA) {
    const message = document.createElement("p");

    message.textContent = "Question : " + question +
        " | Réponse : " + reponse;

    historiqueIA.appendChild(message);
    // SAUVEGARDER L'HISTORIQUE

localStorage.setItem(
    "historiqueIA",
    historiqueIA.innerHTML
);
}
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

// EFFACER L'HISTORIQUE

const boutonEffacer = document.getElementById("effacer-historique");
const historiqueIA = document.getElementById("historique-ia");

if (boutonEffacer && historiqueIA) {
    boutonEffacer.addEventListener("click", function () {
        historiqueIA.innerHTML = "<p>Aucune conversation pour le moment.</p>";

localStorage.removeItem("historiqueIA");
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
