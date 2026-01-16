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
    let choice = prompt(`You: ${humanScore}
Computer: ${computerScore}
Please, enter your choice: Rock, Paper or Scissors?`);

    let humanChoice = choice.toLowerCase();
    return humanChoice;
}

// Get the winner or loser based on the option chosen in a round and increase the winner counter
function playRound (humanChoice, computerChoice) {
    if ((humanChoice == "rock" && computerChoice == "scissors") || 
        (humanChoice == "paper" && computerChoice == "rock") ||
        (humanChoice == "scissors" && computerChoice == "paper")) {
            humanScore++;
            alert(`You win! 
Your choice: ${humanChoice}
beats Computer choice: ${computerChoice}`);
        }
    else if (humanChoice == computerChoice) {
        alert(`It's a tie! 
Your choice: ${humanChoice} 
is equal to Computer choice: ${computerChoice}`);
    }
    else {
        computerScore++;
    alert(`You lose! 
Computer choice: ${computerChoice}
beats your choice: ${humanChoice}`);
    }
}

// Asign the necessary function for play a round
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);


//  Play a game with 5 rounds, If a player beats the other player in 5 rounds, the player wins
function playGame () {
    if (humanScore == 5) {
        alert(`You: ${humanScore}
Computer: ${computerScore}
            You are the winner of the match!`);
    }
    else if (computerScore == 5) {
        alert(`You: ${humanScore}
Computer: ${computerScore}
            The computer is the winner of the match!`);
    }
    else {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
        playGame();
    }
}

playGame();













 
