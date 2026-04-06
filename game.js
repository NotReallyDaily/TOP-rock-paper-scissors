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
        if (humanChoice === "rock") {
            return "rock";
        } else if (humanChoice === "paper") {
            return "paper";
        } else if (humanChoice === "scissors") {
            return "scissors";
        } else { return "This is not a valid choice :(";}

}

console.log(getHumanChoice());