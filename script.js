const quotes = [

    "Success is the sum of small efforts repeated daily.",

    "Do something today that your future self will thank you for.",

    "Dream big. Start small. Act now.",

    "Consistency beats motivation.",

    "Every expert was once a beginner.",

    "Focus on progress, not perfection.",

    "Discipline creates freedom."
];

const quote =
document.getElementById(
    "quote"
);

const generateBtn =
document.getElementById(
    "generateBtn"
);

generateBtn.addEventListener(
    "click",
    () => {

        const randomIndex =
        Math.floor(
            Math.random() *
            quotes.length
        );

        quote.textContent =
        quotes[randomIndex];
    }
);