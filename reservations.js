// SEARCH
document.getElementById("searchInput")
.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();
    const rows = document.querySelectorAll("#reservationTable tr");

    rows.forEach(row => {
        const name = row.children[0].textContent.toLowerCase();
        row.style.display =
            name.includes(value) ? "" : "none";
    });

});


// TOAST
function showToast(message){

    const toast=document.getElementById("toast");

    toast.textContent=message;
    toast.classList.remove("hidden");

    setTimeout(()=>{
        toast.classList.add("hidden");
    },2000);
}


// ACCEPT
document.querySelectorAll(".acceptBtn").forEach(btn=>{

    btn.addEventListener("click",function(){

        const status=this.closest("tr")
        .querySelector(".status");

        status.textContent="Accepted";
        status.className=
        "status inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800";

        showToast("Reservation Accepted ✅");
    });

});


// REJECT
document.querySelectorAll(".rejectBtn").forEach(btn=>{

    btn.addEventListener("click",function(){

        const status=this.closest("tr")
        .querySelector(".status");

        status.textContent="Rejected";
        status.className=
        "status inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800";

        showToast("Reservation Rejected ❌");
    });

});


// DELETE
document.querySelectorAll(".deleteBtn").forEach(btn=>{

    btn.addEventListener("click",function(){

        if(confirm("Delete this reservation ?")){

            this.closest("tr").remove();
            showToast("Reservation Deleted 🗑");

        }

    });

});