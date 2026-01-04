function toggleIDs() {
  const idContainer = document.getElementById("idContainer");
  idContainer.style.display =
    idContainer.style.display === "block" ? "none" : "block";
}

function openID(src) {
  const modal = document.getElementById("idModal");
  const modalImg = document.getElementById("modalID");
  modal.style.display = "flex";
  modalImg.src = src;
}

function closeID() {
  const modal = document.getElementById("idModal");
  modal.style.display = "none";
}
