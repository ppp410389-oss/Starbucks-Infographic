const toggle = document.getElementById("modeToggle");

toggle.addEventListener("click",function(){
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
toggle.textContent="☀";
}else{
toggle.textContent="🌙";
}
});

/* Changing Marketing Text */
const phrases = [
"Market Leader",
"Strong Global Expansion",
"Premium Brand Positioning",
"High Customer Loyalty",
"Competitive Advantage"
];

let i = 0;
setInterval(() => {
i = (i + 1) % phrases.length;
document.getElementById("dynamicText").textContent = phrases[i];
}, 2500);

/* Charts */
new Chart(document.getElementById("investmentChart"),{
type:"bar",
data:{
labels:["Starbucks","McDonald's","Taco Bell","Subway","Dunkin'","KFC"],
datasets:[{
label:"Initial Investment (Thousands USD)",
data:[500,1500,1200,300,400,1300],
backgroundColor:["#2e8b57","#ffadad","#ffd6a5","#a0c4ff","#ffc6ff","#bdb2ff"]
}]
}
});

new Chart(document.getElementById("locationsChart"),{
type:"bar",
data:{
labels:["Starbucks","McDonald's","Taco Bell","Subway","Dunkin'","KFC"],
datasets:[{
label:"Total Locations",
data:[35000,40000,7000,37000,13000,25000],
backgroundColor:["#2e8b57","#ffadad","#ffd6a5","#a0c4ff","#ffc6ff","#bdb2ff"]
}]
}
});

new Chart(document.getElementById("royaltyChart"),{
type:"pie",
data:{
labels:["Starbucks","McDonald's","Taco Bell","Subway","Dunkin'","KFC"],
datasets:[{
data:[6,4,5.5,8,5.9,5],
backgroundColor:["#2e8b57","#ffadad","#ffd6a5","#a0c4ff","#ffc6ff","#bdb2ff"]
}]
}
});

















