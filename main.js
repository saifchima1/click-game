const button = document.getElementById("button");
const score_display = document.getElementById("score_display");
const defaulty = window.getComputedStyle(button).top;
const defaultx = button.style.left;
const defaultcolor = button.style.color;
const defaultbackgroundColor = button.style.backgroundColor;

let score = 0
let timer;

const reset = ()=>{
    score = 0;
        score_display.textContent = `kick: ${score}`;
        button.style.top = defaulty;
        button.style.left = defaultx;
        button.style.backgroundColor = defaultbackgroundColor;
        button.style.color = defaultcolor;
}

button.addEventListener("click",(event)=>{
    event.stopPropagation();
    let moveX = Math.random() * 85; // Keep it within 85% to stay visible
    let moveY = Math.random() * 85;
    score++
    score_display.textContent = `kick: ${score}`;
    if (score >= 10){
        button.style.backgroundColor = "gold";
        button.style.color = `rgb(${255}, ${102}, ${0})`;
    };
    button.style.top = `${moveY}%`;
    button.style.left = `${moveX}%`;
    if (timer){
        clearTimeout(timer)
    }
    timer = setTimeout(()=>{reset()},5000)
})



document.addEventListener("click",(event)=>{
    if(!event.defaultPrevented && event.target !== button){
        reset()
    };
})
