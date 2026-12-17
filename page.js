function revealVisible(entries, observer) {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }
}

if (typeof document !== "undefined") {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(revealVisible, { threshold: 0.2 });
  document.querySelectorAll("section").forEach((s) => observer.observe(s));
}

if (typeof module !== "undefined") module.exports = { revealVisible };
