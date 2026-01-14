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
    let choice = prompt("Please, enter your choice: Rock, Paper or Scissors?");
    let humanChoice = choice.toLowerCase();
    return humanChoice;
}

// Get the winner or loser based on the option chosen in a round and increase the winner counter
function playRound (humanChoice, computerChoice) {
    if ((humanChoice == "rock" && computerChoice == "scissors") || 
        (humanChoice == "paper" && computerChoice == "rock") ||
        (humanChoice == "scissors" && computerChoice == "paper")) {
            humanScore++;
            console.log(`You win! Your choice: ${humanChoice}
                 beats Computer choice: ${computerChoice}`);
        }
    else if (humanChoice == computerChoice) {
        console.log(`It's a tie! Your choice: ${humanChoice} 
            is equal to Computer choice: ${computerChoice}`);
    }
    else {
        computerScore++;
        console.log(`You lose! Computer choice: ${computerChoice}
             beats your choice: ${humanChoice}`);
    }
}

// Asign the necessary function for play a round
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);













 
