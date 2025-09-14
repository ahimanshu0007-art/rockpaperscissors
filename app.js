let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice")
const msg=document.querySelector("#msg")
const userScorepara=document.querySelector("#user-score")
const compScorepara=document.querySelector("#comp-score")
const getCompchoice=()=>{
 const options=["rock","paper","scissor"]
 const rndIdx=Math.floor(Math.random()*3)
 return options[rndIdx];
}
const drawGame=()=>{
    msg.innerText="game is draw try again!"
    msg.style.backgroundColor="#081b31"
}
const showWinner=(userWin)=>{
    if(userWin) {
        msg.style.backgroundColor="green"
        msg.innerText="congratulations! you win "
        userScore++;
        userScorepara.innerText=userScore;
    }
    else  {
        msg.style.backgroundColor="red"
        msg.innerText="Better luck next time"
        compScore++;
        compScorepara.innerText=compScore;
     }
}
const playgame =(userChoice)=>{
    const Compchoice=getCompchoice();
    if(userChoice===Compchoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice==="rock"){
           userWin= Compchoice==="paper"?false:true
        }
        else if(userChoice==="paper"){
            userWin=Compchoice==="scissor"?false:true
        }
        else{
            userWin=Compchoice==="rock" ? false:true
        }
        showWinner(userWin);
    }
    
}
choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
        //console.log("choice was clicked",userChoice)
        playgame(userChoice)
    })
});

