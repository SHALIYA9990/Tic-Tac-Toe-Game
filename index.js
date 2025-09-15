let boxes = document.querySelectorAll(".box");
let resetBtn = document.getElementById("reset-btn");
let newBtn = document.getElementById("new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.getElementById("msg");

let turn = "X";
let board = Array(9).fill("");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

boxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    if (board[index] === "") {
      board[index] = turn;
      box.textContent = turn;
      if (checkWin()) {
        msg.textContent = `${turn} Wins!`;
        msgContainer.classList.remove("hide");
      } else if (board.every(cell => cell !== "")) {
        msg.textContent = `It's a Draw!`;
        msgContainer.classList.remove("hide");
      } else {
        turn = turn === "X" ? "O" : "X";
      }
    }
  });
});

function checkWin() {
  return winPatterns.some(pattern =>
    pattern.every(i => board[i] === turn)
  );
}

function resetGame() {
  board.fill("");
  boxes.forEach(box => box.textContent = "");
  turn = "X";
  msgContainer.classList.add("hide");
}

resetBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);
