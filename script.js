let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScoreVal = document.querySelector("#userScore");
const compScoreVal = document.querySelector("#compScore");

const generateCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};
const playGame = (userChoice) => {
  const compChoice = generateCompChoice();
  if (userChoice === compChoice) {
    msg.innerText = "Game was Draw! Play again";
    msg.style.backgroundColor = "#17153b";
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    Winner(userWin, userChoice, compChoice);
  }
};

const Winner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScoreVal.innerText = userScore;
    msg.innerText = `You Win ! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#008000";
  } else {
    compScore++;
    compScoreVal.innerText = compScore;
    msg.innerText = `You Lose ! ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "#d90429";
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
