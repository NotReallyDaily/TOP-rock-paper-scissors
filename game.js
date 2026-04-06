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

console.log(getComputerChoice());