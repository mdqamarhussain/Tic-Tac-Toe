let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;  //player0,playerX

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    count=0;
    enableBoxes();
    msgContainer.classList.add("hide");

};

let count=0;
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        // alert("Box was clicked");
        if (turnO) {
            box.innerText = "O";
            box.style.color = "#14b8a6"; // Teal from theme
            turnO = false;
        }
        else {
            box.innerText = "X";
            box.style.color = "#ff7849"; // Orange from theme
            turnO = true;
        }

        box.disabled = true;
        count++;
        console.log(count);
        checkWinner(count);
    });
});

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled=true;
    }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const showDraw = () => {
    msg.innerHTML = `Match Draw! Play again`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = (count) => {
    let winnerFound = false;
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val !="" && pos2Val !="" && pos3Val !="") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                winnerFound=true;
                break;
            }
        }
    }

    if(!winnerFound && count===9) {
        showDraw();
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);

