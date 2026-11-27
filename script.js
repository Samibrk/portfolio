const bouton = document.querySelector("#mode");
const page = document.querySelector("body");

function changerMode() {

    page.classList.toggle("sombre");

    if (bouton.textContent.trim() === "Mode sombre") {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }
}

bouton.addEventListener("click", changerMode);