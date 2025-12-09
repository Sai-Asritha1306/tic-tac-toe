let boxes=document.querySelectorAll(".box")
let reset=document.querySelector("#reset");
let newbtn=document.querySelector("#new");
let msgcon=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;
const winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,4,8],
    [2,4,6],
    [0,3,6],
    [1,4,7],
    [2,5,8],
];

const resetGame=()=> {
    turnO=true;
    enableBoxes();
     msgcon.classList.add("hide");

}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("Clicked");
        if(turnO)
        {
            box.innerText="O";
            turnO=false;
        }
        else
        {
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});

const disableBoxes=()=>{
    for(let box of boxes)
        box.disabled=true;
}

const enableBoxes=()=>{
    for(let box of boxes)
    {
        box.disabled=false;
        box.innerText="";
    }
}

const showWinner=(winner)=>{
    msg.innerText=`Congratulations winner is ${winner}`;
    msgcon.classList.remove("hide");
    disableBoxes();
}



const checkWinner=()=>
{
    for(let pattern of winPatterns)
    {
        let pos0Val=boxes[pattern[0]].innerText;
        let pos1Val=boxes[pattern[1]].innerText;
        let pos2Val=boxes[pattern[2]].innerText;
        if(pos0Val!="" && pos1Val!="" && pos2Val!="")
        {
            if(pos0Val==pos1Val && pos1Val==pos2Val)
            {
            showWinner(pos1Val);
            }
        }
    }
}

newbtn.addEventListener("click",resetGame);
reset.addEventListener("click",resetGame);