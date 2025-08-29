"strict";

// Create function (getComputerChoice) that generates the strings "rock", "paper", or "scissors"

function getComputerChoice() {
  let computerChoice = Math.floor(Math.random() * 3) + 1;

  if (computerChoice === 1) {
    computerChoice = "rock";
  } else if (computerChoice === 2) {
    computerChoice = "paper";
  } else {
    computerChoice = "scissors";
  }

  return computerChoice;
}

//////////////////////////////////////////////////////////////////////////////

// Create function (getHumanChoice) that stores a user's entry then returns it as either "rock", "paper", or "scissors"

//OLD FUNCTION

// function getHumanChoice() {
//   let userEntry = prompt("Let's play! Choose one: rock, paper, or scissors");

//   return userEntry.toLowerCase();
// }

// NEW CODE TO GET HUMAN CHOICE (BUTTONS INSTEAD OF PROMPT), ALSO STARTS THE GAME

const btnClicked = document.querySelectorAll(".btn");

btnClicked.forEach((button) => {
  button.addEventListener("click", () => {
    const humanChoice = button.textContent.toLowerCase();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    updateScores();

    // Stops the game once either human or computer wins 5 points
    if (humanScore === 5) {
      displayResults.textContent = "CONGRATS! YOU WON!";
      playAgain();
    } else if (computerScore === 5) {
      displayResults.textContent = "YOU LOST! TRY AGAIN";
      playAgain();
    }
  });
});

//  Adds a button to reset the game
function playAgain() {
  btnClicked.forEach((button) => (button.style.display = "none"));

  let body = document.querySelector("body");
  let tryAgain = document.createElement("button");
  tryAgain.textContent = "TRY AGAIN!";
  body.appendChild(tryAgain);

  tryAgain.addEventListener("click", () => {
    btnClicked.forEach((button) => (button.style.display = "inline-block"));
    humanScore = 0;
    computerScore = 0;
    updateScores();
    tryAgain.remove();
    displayResults.textContent =
      "Let's play rock, paper, scissors. First to get five points win!";
  });
}

//////////////////////////////////////////////////////////////////////////////

// Function that plays a round and displays the result

const displayResults = document.querySelector(".displayResult");
const scores = document.querySelector(".scores");

let humanScore = 0;
let computerScore = 0;

function capFirLet(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    displayResults.textContent = `No one won. You both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    displayResults.textContent = `You won! ${capFirLet(
      humanChoice
    )} beats ${computerChoice}.`;
    humanScore++;
  } else {
    displayResults.textContent = `You lose! ${capFirLet(
      humanChoice
    )} can't beat ${computerChoice}.`;
    computerScore++;
  }

  // scores.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

function updateScores() {
  scores.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

//////////////////////////////////////////////////////////////////////////////
