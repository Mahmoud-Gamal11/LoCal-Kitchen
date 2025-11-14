// nutrition.js
document.addEventListener("DOMContentLoaded", () => {
    // Toggle details
    document.querySelectorAll(".btn-details").forEach(btn => {
        btn.addEventListener("click", () => {
            const panel = btn.nextElementSibling;
            panel.classList.toggle("open");
            btn.textContent = panel.classList.contains("open") ? "Hide Details" : "View Full Details";
        });
    });

    // Animate progress bars on load
    setTimeout(() => {
        document.querySelectorAll(".progress > div").forEach(bar => {
            bar.style.width = bar.parentElement.style.width || bar.style.width;
        });
    }, 300);
});