// =====================================
// ADMIN NOTIFICATION SYSTEM
// NO HTML CHANGE
// =====================================


// ---------- CREATE NOTIFICATION CONTAINER ----------
const container = document.createElement("div");

container.style.position = "fixed";
container.style.top = "20px";
container.style.right = "20px";
container.style.zIndex = "9999";

document.body.appendChild(container);


// ---------- SHOW NOTIFICATION ----------
function showNotification(message, type="info"){

const notif = document.createElement("div");

notif.textContent = message;

notif.style.background =
type==="success" ? "#22C55E" :
type==="warning" ? "#F59E0B" :
"#6366F1";

notif.style.color = "white";
notif.style.padding = "12px 18px";
notif.style.marginTop = "10px";
notif.style.borderRadius = "10px";
notif.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
notif.style.fontWeight = "500";
notif.style.animation = "slideIn 0.4s ease";

container.appendChild(notif);


// auto remove
setTimeout(()=>{
notif.remove();
},4000);

}


// ---------- DETECT NEW DATA ----------
let lastReservations =
JSON.parse(localStorage.getItem("reservations")) || [];

let lastPromotions =
JSON.parse(localStorage.getItem("promotions")) || [];


// check every 3 seconds
setInterval(()=>{

const currentReservations =
JSON.parse(localStorage.getItem("reservations")) || [];

const currentPromotions =
JSON.parse(localStorage.getItem("promotions")) || [];


// NEW RESERVATION
if(currentReservations.length > lastReservations.length){

showNotification(
"✅ New reservation received",
"success"
);

}


// NEW PROMOTION
if(currentPromotions.length > lastPromotions.length){

showNotification(
"🔥 New promotion added",
"warning"
);

}

lastReservations = currentReservations;
lastPromotions = currentPromotions;

},3000);


// ---------- ANIMATION ----------
const style = document.createElement("style");

style.innerHTML = `
@keyframes slideIn{
from{
transform:translateX(100%);
opacity:0;
}
to{
transform:translateX(0);
opacity:1;
}
}
`;

document.head.appendChild(style);