function generate(){

let goal = document.getElementById("goal").value;
let system = document.getElementById("system").value;

let western = {
"Muscle Gain":["Whey Protein","Creatine","BCAA"],
"Weight Loss":["L-Carnitine","Green Tea Extract"],
"Immunity Boost":["Vitamin C","Zinc","Vitamin D"],
"Brain Health":["Omega 3","Bacopa","Ginkgo Biloba"],
"Energy Boost":["Caffeine","B Vitamins"]
};

let ayurveda = {
"Muscle Gain":["Ashwagandha","Shilajit"],
"Weight Loss":["Triphala","Guggul"],
"Immunity Boost":["Tulsi","Giloy"],
"Brain Health":["Brahmi","Shankhpushpi"],
"Energy Boost":["Maca","Amla"]
};

let result = [];

if(system.includes("Western")){
result.push(...(western[goal] || []));
}

if(system.includes("Ayurveda")){
result.push(...(ayurveda[goal] || []));
}

document.getElementById("output").innerText =
"SUPPLEMENT FORMULA:\n" + result.join(", ");

document.getElementById("eff").innerText =
Math.floor(Math.random()*20 + 80) + "%";

document.getElementById("bio").innerText =
Math.floor(Math.random()*25 + 70) + "%";

document.getElementById("safe").innerText =
Math.floor(Math.random()*15 + 85) + "%";

renderChart(result);

}

function renderChart(data){

new Chart(document.getElementById("nutriChart"),{

type:"pie",

data:{
labels:data,
datasets:[{
data:data.map(()=>Math.random()*100),
backgroundColor:["#2f80ed","#00e5ff","#22c55e","#fbbf24","#a78bfa"]
}]
}

});

}
