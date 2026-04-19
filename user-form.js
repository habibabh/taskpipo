// ==========================
// LOAD USER DATA
// ==========================

const form = document.querySelector("form");

const storedUser =
JSON.parse(localStorage.getItem("selectedUser"));

if (storedUser && form) {

const inputs = form.querySelectorAll("input, select");

inputs[0].value = storedUser.name;
inputs[1].value = storedUser.email;

if (inputs[2])
inputs[2].value = storedUser.role.toLowerCase();

if (inputs[3])
inputs[3].value = storedUser.status.toLowerCase();

}


// ==========================
// SAVE CHANGES
// ==========================

if (form) {

form.addEventListener("submit", function(e){

e.preventDefault();

alert("User updated successfully ✅");

window.location.href = "users.html";

});

}


// ==========================
// FORCE PASSWORD RESET
// ==========================

const resetBtn =
document.querySelector('button[type="button"]');

if (resetBtn){

resetBtn.addEventListener("click", function(){

alert("Password reset email sent ✅");

});

}