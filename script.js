guessingText = document.querySelector(".number");
GuessingNumber = Math.trunc(Math.random(1, 20) * 20);
console.log(GuessingNumber);
let score = 20;
let highScore = 0;
document.querySelector(".check").addEventListener("click", function () {
  let InputNumber = Number(document.querySelector(".guess").value);

  if (!InputNumber) {
    document.querySelector(".message").textContent = "No Number Added";
  } else if (InputNumber < GuessingNumber) {
    document.querySelector(".message").textContent = "Too Low";
    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "You Lost";
    }
  } else if (InputNumber > GuessingNumber) {
    document.querySelector(".message").textContent = "Too High";
    if (score > 1) {
      score--;
      document.querySelector(".score").textContent = score;
    } else {
      document.querySelector(".message").textContent = "You Lost";
    }
  } else if (InputNumber == GuessingNumber) {
    document.querySelector("body").style.backgroundColor = "#60b347";
    document.querySelector(".Win").textContent = "YOU WOOON !";
    document.querySelector(".message").textContent = "Right Number";
    guessingText.textContent = GuessingNumber;
    if (score > highScore) {
      highScore = score;
      document.querySelector(".highscore").textContent = highScore;
    }
  }
});
