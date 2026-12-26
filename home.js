function openApp(app){

let sections = document.querySelectorAll(".app");

sections.forEach(s => s.classList.remove("active"));

document.getElementById(app).classList.add("active");

}

// Default home open
openApp("home");
