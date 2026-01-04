// === ACTIVITY MODAL ===
const activityModal = document.getElementById("activityModal");
const activityFrame = document.getElementById("activityFrame");

document.querySelectorAll(".image-container").forEach(container => {
  container.addEventListener("click", () => {
    const activitySrc = container.getAttribute("data-activity");
    activityFrame.src = activitySrc;
    activityModal.style.display = "flex";
  });
});

function closeModal() {
  activityModal.style.display = "none";
  activityFrame.src = ""; // Clear the iframe src to stop the activity
}

// === Close modal when clicking outside ===
window.addEventListener("click", (e) => {
  if (e.target === activityModal) closeModal();
});

// ✅ Make sure modal is hidden when the page loads
window.addEventListener("load", () => {
  activityModal.style.display = "none";
});
