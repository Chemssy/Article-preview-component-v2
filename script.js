const popover = document.querySelector(".popover");

const buttonShare = document.getElementById("button-share");


buttonShare.addEventListener("click",()=>{
    popover.classList.toggle("popover-active");
    buttonShare.classList.toggle("active")
})

console.log(buttonShare);

console.log(popover);