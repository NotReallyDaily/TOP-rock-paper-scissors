/*
Generate computer's choice
Take human input
Figure out which is stronger
Return winner
*/

function getComputerChoice() {
    let computerChoice = (Math.floor(Math.random() * 3) +  1);
        if (computerChoice === 1) {
            return "rock";
        } else if (computerChoice === 2) {
            return "paper";
        } else {
            return "scissors";
        }
}

function getHumanChoice() {
    let humanChoice = prompt('Enter "rock", "paper", or "scissors"');
        if (humanChoice.toLowerCase() === "rock") {
            return "rock";
        } else if (humanChoice.toLowerCase() === "paper") {
            return "paper";
        } else if (humanChoice.toLowerCase() === "scissors") {
            return "scissors";
        } else { return "This is not a valid choice :(";}

}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {

}

console.log(getHumanChoice());