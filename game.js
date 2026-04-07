/*
Generate computer's choice
Take human input
Figure out which is stronger
Return winner
*/

function getComputerChoice() {
    let computerChoice = (Math.floor(Math.random() * 3) + 1);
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
    }

}


function playGame() {
    
    let humanScore = 0;
    let computerScore = 0;

    function playRound() {

        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        if (humanChoice === computerChoice) {
            return `The computer chose ${computerChoice} and you chose ${humanChoice}...
It's a tie!
The computer's score is: ${computerScore}. Your score is: ${humanScore}`;
        } else if ((humanChoice === "rock" && computerChoice === "paper")) {
            return `The computer chose ${computerChoice} and you chose ${humanChoice}...
You lose!
The computer's score is: ${++computerScore}. Your score is: ${humanScore}`;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            return `The computer chose ${computerChoice} and you chose ${humanChoice}...
You lose!
The computer's score is: ${++computerScore}. Your score is: ${humanScore}`;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            return `The computer chose ${computerChoice + 1} and you chose ${humanChoice}...
You lose!
The computer's score is: ${++computerScore}. Your score is: ${humanScore}`;
        } else {
            return `The computer chose ${computerChoice} and you chose ${humanChoice}...
You win!
The computer's score is: ${computerScore}. Your score is: ${++humanScore}`;
        }
    }

    console.log(playRound())
    console.log(playRound())
    console.log(playRound())
    console.log(playRound())
    console.log(playRound())
}

console.log(playGame())