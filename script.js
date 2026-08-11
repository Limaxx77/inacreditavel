const sections = [...document.querySelectorAll(".panel")];
const dots = [...document.querySelectorAll(".dot")];
const progressBar = document.getElementById("progressBar");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const items = entry.target.querySelectorAll(".reveal");
    items.forEach((item, index) => {
      setTimeout(() => item.classList.add("visible"), 110 * index);
    });
  });
}, { threshold: 0.32 });

sections.forEach(section => revealObserver.observe(section));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = sections.indexOf(entry.target);
      dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
    }
  });
}, { threshold: 0.62 });

sections.forEach(section => sectionObserver.observe(section));

window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const value = max > 0 ? (window.scrollY / max) * 100 : 0;
  progressBar.style.width = `${value}%`;
});

document.getElementById("playBtn").addEventListener("click", () => {
  const q = encodeURIComponent("Cristiano Araújo Caso Indefinido");
  window.open(`https://www.youtube.com/results?search_query=${q}`, "_blank", "noopener,noreferrer");
});
