function generateFormula(){

let skin = document.getElementById("skinType").value;
let goal = document.getElementById("goal").value;
let system = document.getElementById("system").value;

let western = ["Niacinamide", "Hyaluronic Acid", "Retinol"];
let ayurveda = ["Neem", "Turmeric", "Aloe Vera"];

let result = [];

if(system.includes("Western")){
result.push(...western);
}

if(system.includes("Ayurveda")){
result.push(...ayurveda);
}

document.getElementById("result").innerText =
"FORMULA:\n" + result.join(", ");

// SCORESdocument.getElementById("safety").innerText =
Math.floor(Math.random()*20 + 80) + "%";

document.getElementById("effectiveness").innerText =
Math.floor(Math.random()*25 + 75) + "%";

document.getElementById("ayurvedaScore").innerText =
Math.floor(Math.random()*30 + 70) + "%";

// CHART

renderCharts(result);

}

function saveFormula(){

let data = document.getElementById("customIngredients").value;

alert("Cosmetic Product Saved:\n" + data);

}

function renderCharts(data){

new Chart(document.getElementById("ingredientChart"),{

type:"pie",

data:{
labels:data,
datasets:[{
data:data.map(()=>Math.random()*100),
backgroundColor:["#2f80ed","#00e5ff","#22c55e","#fbbf24"]
}]
}

});

new Chart(document.getElementById("skinChart"),{

type:"bar",

data:{
labels:["Suitability","Safety","Absorption"],
datasets:[{
data:[85,90,80],
backgroundColor:"#2f80ed"
}]
}

});

}
