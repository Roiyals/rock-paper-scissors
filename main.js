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

// NEW CODE TO GET HUMAN CHOICE (BUTTONS INSTEAD OF PROMPT)

const btnClicked = document.querySelectorAll(".btn");

btnClicked.forEach((button) => {
  button.addEventListener("click", () => {
    const humanChoice = button.textContent.toLowerCase();
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  });
});

//////////////////////////////////////////////////////////////////////////////

// Function that plays a round and displays the result

const displayResults = document.querySelector(".displayResult");
const scores = document.querySelector(".scores");

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    displayResults.textContent = `No one won. You both chose ${humanChoice}.`;
  } else if (
    (humanChoice === "scissors" && computerChoice === "paper") ||
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock")
  ) {
    displayResults.textContent = `You won! ${humanChoice} beats ${computerChoice}`;
    humanScore += 1;
  } else {
    displayResults.textContent = `You lose! ${humanChoice} can't beat ${computerChoice}`;
    computerScore += 1;
  }

  scores.textContent = `Human: ${humanScore} | Computer: ${computerScore}`;
}

// function playGame() {
//   // Variables for score

//   // Loops the playRound function 5 times
//   for (let i = 0; i < 5; i++) {
//     // Announce who's the winner in the round and increment scores

//     const computerSelection = getComputerChoice();
//     const humanSelection = getHumanChoice;

//     // Calls the playRound function
//     playRound(humanSelection, computerSelection);
//     // Announces the score
//     console.log(humanScore, computerScore);
//   }

//   // Announces the final winner
//   if (humanScore > computerScore) {
//     alert("CONGRATULATIONS! YOU WON THE GAME");
//   } else if (computerScore > humanScore) {
//     alert("YOU LOST! TRY AGAIN.");
//   } else {
//     alert("IT'S A TIE!");
//   }
// }

// playGame();
