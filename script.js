let flashcards = [{
        question: "What is HTML?",
        answer: "HTML is the structure of a webpage."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style webpages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds interactivity to websites."
    },
    {
        question: "What is Cyber Security?",
        answer: "It protects systems and data from attacks."
    }
];

let currentCard = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");

const showBtn = document.getElementById("showBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const addBtn = document.getElementById("addBtn");
const editBtn = document.getElementById("editBtn");
const deleteBtn = document.getElementById("deleteBtn");

const newQuestion = document.getElementById("newQuestion");
const newAnswer = document.getElementById("newAnswer");


function displayCard() {
    question.textContent = flashcards[currentCard].question;
    answer.textContent = flashcards[currentCard].answer;
    answer.style.display = "none";
}


showBtn.addEventListener("click", function() {

    if (answer.style.display === "none") {
        answer.style.display = "block";
        showBtn.textContent = "Hide Answer";
    } else {
        answer.style.display = "none";
        showBtn.textContent = "Show Answer";
    }
});


nextBtn.addEventListener("click", function() {

    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
});


prevBtn.addEventListener("click", function() {

    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
});


addBtn.addEventListener("click", function() {

    if (newQuestion.value !== "" && newAnswer.value !== "") {

        flashcards.push({
            question: newQuestion.value,
            answer: newAnswer.value
        });

        newQuestion.value = "";
        newAnswer.value = "";

        alert("New flashcard added successfully!");
    }

});
editBtn.addEventListener("click", function() {

    let updatedQuestion = prompt(
        "Edit your question:",
        flashcards[currentCard].question
    );

    let updatedAnswer = prompt(
        "Edit your answer:",
        flashcards[currentCard].answer
    );

    if (updatedQuestion !== null && updatedAnswer !== null) {

        flashcards[currentCard].question = updatedQuestion;
        flashcards[currentCard].answer = updatedAnswer;

        displayCard();

        alert("Flashcard updated successfully!");
    }

});
deleteBtn.addEventListener("click", function() {

    if (flashcards.length === 1) {
        alert("At least one flashcard must remain!");
        return;
    }

    let confirmDelete = confirm(
        "Are you sure you want to delete this flashcard?"
    );

    if (confirmDelete) {

        flashcards.splice(currentCard, 1);

        if (currentCard >= flashcards.length) {
            currentCard = flashcards.length - 1;
        }

        displayCard();

        alert("Flashcard deleted successfully!");
    }

});

displayCard();