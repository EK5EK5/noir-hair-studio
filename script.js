
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Menü schließen" : "Menü öffnen"
  );
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-label", "Menü öffnen");
  });
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) return;

  const subject = encodeURIComponent("Terminanfrage von " + name);

  const body = encodeURIComponent(
    "Name: " + name +
    "\nE-Mail: " + email +
    "\n\nNachricht:\n" + message
  );

  window.location.href =
    "mailto:hallo@noir-hair.de?subject=" + subject + "&body=" + body;
});
