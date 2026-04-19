// ====================================
// REAL ADMIN STATISTICS SYSTEM
// NO HTML CHANGE
// ====================================


// ---------- LOAD DATA ----------
const reservations =
JSON.parse(localStorage.getItem("reservations")) || [];

const promotions =
JSON.parse(localStorage.getItem("promotions")) || [];


// ---------- CALCULATIONS ----------

// reservations per space
const spaces = {
"Shared Space":0,
"Private Office":0,
"Meeting Room":0
};

let totalRevenue = 0;

reservations.forEach(r=>{

if(spaces[r.space]){
spaces[r.space]++;
}

totalRevenue += Number(r.price || 0);

});


// monthly reservations
const months = new Array(12).fill(0);

reservations.forEach(r=>{

const d = new Date(r.date);

if(!isNaN(d)){
months[d.getMonth()]++;
}

});


// monthly revenue
const revenueMonths = new Array(12).fill(0);

reservations.forEach(r=>{

const d = new Date(r.date);

if(!isNaN(d)){
revenueMonths[d.getMonth()] += Number(r.price || 0);
}

});


// ---------- FIND PLACEHOLDERS ----------
const placeholders =
document.querySelectorAll(".border-dashed");


placeholders.forEach((box,index)=>{

box.innerHTML = "";

const canvas = document.createElement("canvas");

canvas.height = 250;

box.appendChild(canvas);


// ================= PIE =================
if(index===0){

new Chart(canvas,{
type:"pie",
data:{
labels:Object.keys(spaces),
datasets:[{
data:Object.values(spaces),
backgroundColor:[
"#6366F1",
"#22C55E",
"#F59E0B"
]
}]
},
options:{
plugins:{legend:{position:"bottom"}}
}
});

}


// ================= BAR =================
if(index===1){

new Chart(canvas,{
type:"bar",
data:{
labels:[
"Jan","Feb","Mar","Apr","May","Jun",
"Jul","Aug","Sep","Oct","Nov","Dec"
],
datasets:[{
label:"Reservations",
data:months,
backgroundColor:"#6366F1"
}]
},
options:{
scales:{y:{beginAtZero:true}}
}
});

}


// ================= LINE =================
if(index===2){

new Chart(canvas,{
type:"line",
data:{
labels:[
"Jan","Feb","Mar","Apr","May","Jun",
"Jul","Aug","Sep","Oct","Nov","Dec"
],
datasets:[{
label:"Revenue ($)",
data:revenueMonths,
borderColor:"#6366F1",
fill:false,
tension:0.3
}]
}
});

}

});


// ====================================
// UPDATE KPI CARDS AUTOMATICALLY
// ====================================

const kpis = document.querySelectorAll("h3");

if(kpis.length>=4){

kpis[0].textContent = reservations.length;
kpis[1].textContent = totalRevenue + " $";
kpis[2].textContent = promotions.length;

const occupancy =
reservations.length*5;

kpis[3].textContent = occupancy + "%";

}