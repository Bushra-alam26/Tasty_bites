// Redirect when clicking "Order Now" on the home page
document.addEventListener("DOMContentLoaded", () => {
  const orderBtn = document.getElementById("orderNowBtn");
  if (orderBtn) {
    orderBtn.addEventListener("click", () => {
      window.location.href = "menu.html";
    });
  }

  // Contact form submit alert (demo only)
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value;
      alert(`Thank you, ${name}! Your message has been sent.`);
      form.reset();
    });
  }
});
