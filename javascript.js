// Initialize player scores
let humanScore = 0;
let computerScore = 0;

// Get a random choice for the computer
function getComputerChoice() {
    let computerChoice = Math.floor(Math.random() * 3);
    if (computerChoice == 0) {
        return "rock";
    }
    else if (computerChoice == 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

// Get a human choice with a prompt
function getHumanChoice(){
    let humanChoice = prompt("Please, enter your choice: Rock, Paper or Scissors");
    return humanChoice;
}
 
