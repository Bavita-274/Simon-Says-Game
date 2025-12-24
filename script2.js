let gameSeq = [];
let userSeq = [];

let btns = ["yellow","red","green","purple"];

let started = false;
let level = 0;
let highScore = localStorage.getItem("highScore") || 0;
let h2 = document.querySelector("h2");
let scoreDisplay = document.querySelector("#score");
scoreDisplay.innerText = `High Score: ${highScore}`;

document.addEventListener("keypress",function(){
    if (started == false) {
        console.log("game is started");
        started = true;

        levelUp();
    }
}); 

function gameFlash(btn){
    btn.classList.add("gameflash");
     playSound("normal");
    setTimeout(function(){
        btn.classList.remove("gameflash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;
    let ranIndx = Math.floor(Math.random() * 4);
    let ranColor = btns[ranIndx];
    let ranBtn = document.querySelector(`.${ranColor}`);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    gameFlash(ranBtn);

};

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        playSound("normal");
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp, 1000);
        }
    }else{
        playSound("wrong");
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
        }
        h2.innerHTML = `Game over! Your score was <b>${level}</b> <br>Press any key to start.`;
        scoreDisplay.innerText = `High Score: ${highScore}`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor = "white";
        },200);
        reset();
    }
}

function btnPress(){
    let btn = this;
    userFlash(btn);
    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click", btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

function playSound(type) {
    let audio;
    if (type === "wrong") {
        audio = new Audio("wrong.mp3");
    } else {
        audio = new Audio("sound.mp3");
    }
    audio.play();
}
