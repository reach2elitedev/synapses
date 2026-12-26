
  }
JavaScript
const hamburger =
document.getElementById("hamburger");

const navLinks =
document.getElementById("navLinks");

hamburger.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});
// floating particles generator
for(let i=0;i<40;i++){
  let p=document.createElement("div");
  p.className="particle";
  p.style.left=Math.random()*100+"%";
  p.style.top=Math.random()*100+"%";
  p.style.animationDuration=(3+Math.random()*5)+"s";
  document.body.appendChild(p);
}

// button interaction simulation
document.querySelector(".primary-btn").addEventListener("click",()=>{
  alert("Running Bio-OS Simulation... (prototype)");
});

function generateAnswer(){

let q=document.getElementById("question").value;

let response=document.getElementById("response");

response.innerHTML=`


const observer = new IntersectionObserver(entries => {

entries.forEach(entry => {

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

document.querySelectorAll(
".tech-card,.research-card,.dash-card,.publication-card,.partner"
).forEach(el=>{

observer.observe(el);
Blog Search JavaScript
const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup",()=>{

const filter =
searchInput.value.toLowerCase();

const cards =
document.querySelectorAll(".blog-card");

cards.forEach(card=>{

const text =
card.innerText.toLowerCase();

if(text.includes(filter)){

card.style.display="block";
}
const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener("keyup",()=>{

const filter =
searchInput.value.toLowerCase();

const cards =
document.querySelectorAll(".blog-card");

cards.forEach(card=>{
const text =
card.innerText.toLowerCase();

if(text.includes(filter)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

    