let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.querySelector('#msg');
let newGameBtn = document.querySelector('#new-game');

let turnX = true;

let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetGame = () => {
    enableBoxes();
    turnX = true;
    msgContainer.classList.add("hide");
    clickCount = 0;
}

let clickCount = 0;

boxes.forEach((box) => { 
    box.addEventListener("click", () => {
        console.log('Box clicked');
        clickCount++;
        if(turnX) {
            box.innerHTML = 'X';
            box.style.color = "blue";
            turnX = false;
        }
        else {
            box.innerHTML = 'O';
            box.style.color = "red";
            turnX = true;
        }
    
        box.disabled = true;
        checkWinner();
        
         if(clickCount === 9 && msgContainer.classList.contains("hide")) {
            msg.innerHTML = "It's a Draw!";
            msgContainer.classList.remove("hide");
            disableBoxes();
        
        }


    });
});

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
    }
};

const showWinner = (winner) => {
    msg.innerHTML = `Congratulations!Winner: ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    clickCount = 0;
}

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerHTML;
        let pos2 = boxes[pattern[1]].innerHTML;
        let pos3 = boxes[pattern[2]].innerHTML;
        if(pos1 !== "" && pos2 !== "" && pos3 !== "") {
            if(pos1 === pos2 && pos2 === pos3) {
                console.log(`Winner: ${pos1}`);
                showWinner(pos1);
            }
        }
    }
    
}

resetBtn.addEventListener("click", resetGame);
newGameBtn.addEventListener("click", resetGame);