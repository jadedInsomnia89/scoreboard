let homeScore = 0;
let guestScore = 0;
const homeScoreEle = document.getElementById("home-score");
const guestScoreEle = document.getElementById("guest-score");
homeScoreEle.textContent = homeScore;
guestScoreEle.textContent = guestScore;

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    let buttonID = event.target.id;
    let incrementAmount;

    if (buttonID.includes("one")) incrementAmount = 1;
    else if (buttonID.includes("two")) incrementAmount = 2;
    else if (buttonID.includes("three")) incrementAmount = 3;

    if (buttonID.includes("home")) {
      homeScore += incrementAmount;
      homeScoreEle.textContent = homeScore;
    } else if (buttonID.includes("guest")) {
      guestScore += incrementAmount;
      guestScoreEle.textContent = guestScore;
    }
  });
});
