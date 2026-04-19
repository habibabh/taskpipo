document.addEventListener("DOMContentLoaded", () => {

  // =========================
  // TOAST SYSTEM
  // =========================
  function showToast(message){

    let toast = document.getElementById("toast");

    if(!toast){
      toast = document.createElement("div");
      toast.id = "toast";

      toast.className =
        "fixed bottom-5 right-5 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg z-50";

      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.display = "block";

    setTimeout(() => {
      toast.style.display = "none";
    }, 2000);
  }


  // =========================
  // SHOW SAVE MESSAGE
  // =========================
  if (localStorage.getItem("promoSuccess") === "1") {
    showToast("Promotion Saved ✅");
    localStorage.removeItem("promoSuccess");
  }


  // =========================
  // DELETE PROMOTION
  // =========================
  document.querySelectorAll("button").forEach(btn => {

    if (btn.textContent.trim() === "Delete") {

      btn.addEventListener("click", function () {

        if (confirm("Delete this promotion ?")) {
          this.closest("tr").remove();
          showToast("Promotion deleted 🗑");
        }

      });

    }

  });


  // =========================
  // AUTO STATUS CHECK
  // =========================
  function checkPromoDates(){

    const rows = document.querySelectorAll("tbody tr");
    const today = new Date();

    rows.forEach(row => {

      const dateCell = row.children[2].textContent;
      const statusSpan = row.querySelector("span");

      const parts = dateCell.split("-");
      if(parts.length < 2) return;

      const endDate = new Date(parts[1].trim());

      if (today > endDate) {
        statusSpan.textContent = "Expired";
        statusSpan.className =
          "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800";
      }

    });

  }

  checkPromoDates();


  // =========================
  // SEARCH INPUT
  // =========================
  const header = document.querySelector("header");

  const input = document.createElement("input");
  input.placeholder = "Search promo...";
  input.className = "ml-6 border px-3 py-1 rounded text-sm";

  header.appendChild(input);

  input.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll("tbody tr").forEach(row => {

      const code = row.children[0].textContent.toLowerCase();

      row.style.display = code.includes(value) ? "" : "none";

    });

  });

});