const flashcards = [
    { term: "HTML", definition: "HyperText Markup Language" },
    { term: "CSS", definition: "Cascading Style Sheets" },
    { term: "JavaScript", definition: "Programming language of the web" }
];

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;

// Start with this function to simply display the card
function displayCard() {
    const card = flashcards[currentIndex];
    const cardElement = document.getElementById("card-content");
    if(showingTerm){
        cardElement.textContent = card.definition;
    } else {
        cardElement.textContent = card.term; 
    }
}

function addCard(){
    const newTerm = document.getElementById("new-term")
    const newDefinition = document.getElementById("new-definition")

    if(newTerm.value.length !== '' && newDefinition.value.length !== ''){
        flashcards.push({ term: newTerm.value, definition: newDefinition.value });
        newTerm.value = "";
        newDefinition.value = "";
        currentIndex = flashcards.length - 1;
        showingTerm = false;
        displayCard();
    }
    
   
}
function flipCard(){
    showingTerm = !showingTerm;
    displayCard();
}
function nextCard(){
    if(currentIndex === flashcards.length - 1){
        currentIndex = 0;
    } else{
        currentIndex++;
    }

    showingTerm = false;
    displayCard();
}

function prevCard(){
    if(currentIndex === 0){
        currentIndex = flashcards.length - 1;
    } else{
        currentIndex--;
    }

    showingTerm = false;
    displayCard();
}

// The rest of the code you will write is apart of event listeners
const clickCard = document.getElementById("flashcard");
const addButton = document.getElementById("add-card-btn");
const nextButton = document.getElementById("next-btn");
const prevButton = document.getElementById("prev-btn");

clickCard.addEventListener('click', flipCard);
addButton.addEventListener('click', addCard);
nextButton.addEventListener('click', nextCard);
prevButton.addEventListener('click', prevCard);

// This line will display the card when the page is refreshed
window.onload = displayCard;
