let crimson = document.querySelector('.crimson')
let green = document.querySelector('.green')
let blue = document.querySelector('.blue')
let yellow = document.querySelector('.yellow')
let h3 = document.querySelector('h3')
let h1 = document.querySelector('h1')
let body = document.querySelector('body')

let btnColors =  ['crimson','green','yellow','blue'];  //You have stored the color options
let gameSeq = [];  //sequence created by game
let userSeq =[];   //sequence user creates by clicking
let started = false;
let level=0;

document.getElementById('toggle').addEventListener('click',() => {
    document.body.classList.toggle('dark');
})
function btnflash(color){
    let btn = document.getElementById(color);
    btn.classList.add('flash')
    setTimeout(() => {
        btn.classList.remove('flash');
    }, 200);
}

// function playSequence(){
//     let i = 0;
//     userSeq = [];
//     let interval = setInterval(() => {
//         btnflash(gameSeq[i]);
//         i++;
//         if(i>=gameSeq.length){
//             clearInterval(interval)
//         }
//     },600);
// }

function levelup() {
    userSeq =[];
    level++;
    h3.innerText = `Level ${level}`;
    let randIdx = Math.floor(Math.random()*4);
    let randomColor = btnColors[randIdx];
    gameSeq.push(randomColor);
    // if here you want to repeat all colors sequence before user tells sequence, you can sequence (commented now) function here
    setTimeout(() => {
        btnflash(randomColor)
    }, 500);
    document.getElementById('score').innerText = `Score: ${level-1}`
}

function btnPress(){
    if(!started) return;
    let clickedcolor = this.id;
    userSeq.push(clickedcolor);
    btnflash(clickedcolor);
    checkAns(userSeq.length - 1)
}

function checkAns(idx){
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelup,1000);
        }
    }else{
        h3.innerHTML=`Game Over: Press any key to start again.  Your score is <b>${level}<b>`
        document.body.classList.add(`game-over`); //can also set body backgroundcolor as red
        setTimeout(() => {
            document.body.classList.remove(`game-over`) //again set body backgroundcolor as white after .5sec
        }, 500);
        resetGame();
    }
}

function resetGame(){
    level = 0;
    gameSeq=[];
    userSeq =[];
    started = false;
}

let allBtns = document.querySelectorAll('.box');
for(btn of allBtns){
    btn.addEventListener('click',btnPress)
}

document.addEventListener('keypress', function(){
    if(started === false){
        console.log('Game is started');
        started = true;
        levelup();
    }    
})   