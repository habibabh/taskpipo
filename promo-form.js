document.addEventListener("DOMContentLoaded", () => {

  const form = document.querySelector("form");

  const promoCode = document.querySelector('input[type="text"]');
  const discount = document.querySelector('input[type="number"]');
  const dateInputs = document.querySelectorAll('input[type="date"]');

  const startDate = dateInputs[0];
  const endDate = dateInputs[1];

  function showToast(message, isError = false) {
    let toast = document.getElementById("toast");

    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toast";
      document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.style.position = "fixed";
    toast.style.bottom = "20px";
    toast.style.right = "20px";
    toast.style.padding = "12px 18px";
    toast.style.borderRadius = "10px";
    toast.style.color = "white";
    toast.style.zIndex = "9999";
    toast.style.background = isError ? "#ef4444" : "#10b981";
    toast.style.display = "block";

    setTimeout(() => {
      toast.style.display = "none";
    }, 2000);
  }

  // uppercase promo code
  promoCode.addEventListener("input", () => {
    promoCode.value = promoCode.value.toUpperCase().replace(/\s+/g, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const code = promoCode.value.trim();
    const disc = Number(discount.value);
    const start = startDate.value;
    const end = endDate.value;

    if (!code || !discount.value || !start || !end) {
      showToast("Fill all fields ⚠", true);
      return;
    }

    if (disc < 1 || disc > 100) {
      showToast("Discount must be 1–100 ❌", true);
      return;
    }

    if (new Date(start) > new Date(end)) {
      showToast("End date must be after start date ❌", true);
      return;
    }

    // ✅ save message for next page
    localStorage.setItem("promoSuccess", "1");

    // redirect
    window.location.href = "promotions.html";
  });

});