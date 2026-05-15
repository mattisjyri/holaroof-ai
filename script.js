const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#nav-links");
const demoForm = document.querySelector("#demo-form");
const formStatus = document.querySelector(".form-status");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (demoForm && formStatus) {
  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(demoForm);
    const name = String(formData.get("name") || "").trim();

    formStatus.textContent = name
      ? `Aitäh, ${name}! Võtame sinuga peagi ühendust.`
      : "Aitäh! Võtame sinuga peagi ühendust.";
    demoForm.reset();
  });
}
