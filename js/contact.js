// contact.js
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);

  // Simulate send
  const btn = form.querySelector("button");
  btn.innerHTML = "Sending...";
  btn.disabled = true;

  setTimeout(() => {
    alert("Message sent! We'll reply within 24 hours.");
    form.reset();
    btn.innerHTML = "Send Message";
    btn.disabled = false;
  }, 1500);
});