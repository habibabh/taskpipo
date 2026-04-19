// ==========================
// USERS MANAGEMENT
// ==========================

// ---------- SEARCH ----------
const searchInput = document.querySelector('input[placeholder*="Search"]');

if (searchInput) {

searchInput.addEventListener("keyup", function () {

const value = this.value.toLowerCase();
const rows = document.querySelectorAll("tbody tr");

rows.forEach(row => {

const text = row.innerText.toLowerCase();

row.style.display =
text.includes(value) ? "" : "none";

});

});

}


// ---------- DELETE USER ----------
document.querySelectorAll("tbody button").forEach(btn => {

btn.addEventListener("click", function () {

if (confirm("Delete this user ?")) {

this.closest("tr").remove();

}

});

});


// ---------- EDIT USER (SEND DATA TO FORM) ----------
document.querySelectorAll('a[title="Edit"]').forEach(editBtn => {

editBtn.addEventListener("click", function () {

const row = this.closest("tr");

const user = {
name: row.children[0].innerText,
email: row.children[1].innerText,
role: row.children[2].innerText,
status: row.children[3].innerText.trim()
};

localStorage.setItem("selectedUser",
JSON.stringify(user));

});

});