let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let msgCont = document.querySelector(".msg");
let msg = document.querySelector("#msg");

let turnO = true;
let count = 0;

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {

        if (turnO) {
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        }
        else {
            box.innerText = "X";
            box.style.color = "green";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();
        if (count === 9 && !isWinner) {
            msg.innerText = `Game is a Draw`;
            msgCont.classList.remove("hide");
            for (let box of boxes)
                box.disabled = true;
        }
    })
});

const showWinner = (winner) => {
    msg.innerText = `Winner is ${winner}`;
    msgCont.classList.remove("hide");
}

const checkWinner = () => {
    for (let p of winPatterns) {
        let pos1 = boxes[p[0]].innerText;
        let pos2 = boxes[p[1]].innerText;
        let pos3 = boxes[p[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                console.log("Winner", pos1);
                showWinner(pos1);

                p.forEach((i) => {
                    boxes[i].classList.add("changeBG");
                });

                for (let box of boxes) {
                    box.disabled = true;
                }
            }
        }
    }
}

const resetGame = () => {
    turnO = true;
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        msgCont.classList.add("hide");
        box.classList.remove("changeBG");
    }
}

reset.addEventListener("click", resetGame);