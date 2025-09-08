function popup() {
    const name = document.getElementById("inputID").value;
    if (name.trim() === "") {
        alert("Vänligen skriv in ditt namn först!");
        return;
    }
    
    document.getElementById("userName").textContent = name;
    const overlay = document.getElementById("popupOverlay");
    overlay.style.display = "block";
    setTimeout(() => overlay.classList.add("show"), 10);
}

function closePopup() {
    const overlay = document.getElementById("popupOverlay");
    overlay.classList.remove("show");
    setTimeout(() => {
        overlay.style.display = "none";
        document.getElementById("inputID").value = "";
    }, 300);
}


document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closePopup();
    }
});

// Stäng när man klickar utanför popupen!
document.getElementById("popupOverlay").addEventListener("click", function(e) {
    if (e.target === this) {
        closePopup();
    }
});

document.getElementById("clickID").addEventListener("click", popup);