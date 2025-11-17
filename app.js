let flip_btn = document.querySelector('#flip');
let color_hex = document.querySelector('#color');
let body = document.body;

function randomColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
};
flip_btn.addEventListener("click",function(){
    body.style.background=randomColor();
    color_hex.innerHTML = randomColor();
});

// flip_btn.addEventListener("click",function(){
// body.style.background=hex();
// color_hex.innerHTML = hex();
// });

// function hex(){

// let hex = '#' + Math.floor(Math.random()*16777215).toString(16); 

// return hex; 
// }