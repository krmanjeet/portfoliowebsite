// "Copy email" button. Without JavaScript the button stays hidden and the mail link still works.
const button = document.querySelector("#copy-email");
const email = document.querySelector("#email").textContent.trim();

if (navigator.clipboard) {
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => { button.textContent = "Copy email"; }, 2000);
  });
}

// System diagram: clicking a row explains it. The rows also play through once when the page opens.
const rows = [...document.querySelectorAll(".row")];
const caption = document.querySelector(".system figcaption");
let tour;

function show(row) {
  rows.forEach((r) => r.setAttribute("aria-pressed", String(r === row)));
  caption.querySelector("strong").textContent = row.dataset.title;
  caption.querySelector("span").textContent = row.dataset.text;
}

rows.forEach((row) => row.addEventListener("click", () => {
  clearInterval(tour);
  caption.setAttribute("aria-live", "polite");
  show(row);
}));

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let step = 0;
  tour = setInterval(() => {
    step += 1;
    show(rows[step % rows.length]);
    if (step === rows.length) clearInterval(tour);
  }, 3500);
}

// Mark the section being read in the top menu.
const links = [...document.querySelectorAll(".bar nav a")];
const watcher = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const link = links.find((a) => a.hash === `#${entry.target.id}`);
    if (entry.isIntersecting) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}, { rootMargin: "-40% 0px -59% 0px" });
links.forEach((a) => watcher.observe(document.querySelector(a.hash)));
