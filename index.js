const you = document.getElementById("you");
const comp = document.getElementById("comp");
const yourScore = document.getElementById("yourScore");
const compScore = document.getElementById("compScore");
const result = document.getElementById("result");
const choices = ["rock", "paper", "scissors"];

let youScore = 0;
let computerScore = 0;

const rules = {
    rock: "scissors",
    scissors: "paper",
    paper: "rock",
};

const emoji = {
    rock: "👊",
    paper: "✋",
    scissors: "✌️",
};

document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
        const youChoices = btn.dataset.emo;
        const compChoices = choices[Math.floor(Math.random() * 3)];

        you.textContent = emoji[youChoices];
        comp.textContent = emoji[compChoices];

        if (youChoices === compChoices) {
            result.textContent = "Tie";
            result.style.color = "gray";
        } else if (rules[youChoices] === compChoices) {
            result.textContent = "You Win";
            result.style.color = "green";
            youScore++;
        } else {
            result.textContent = "You Lose";
            result.style.color = "red";
            computerScore++;
        }

        yourScore.textContent = youScore;
        compScore.textContent = computerScore;
    });
});
