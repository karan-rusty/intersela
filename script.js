var canvas = document.getElementById("stars");
var ctx = canvas.getContext("2d");
var stars = [];

function resize() {
  for (var i = 0; i < stars.length; i++) {
    stars[i].x = (stars[i].x * window.innerWidth) / canvas.width;
    stars[i].y = (stars[i].y * window.innerHeight) / canvas.height;
  }
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

for (var i = 0; i < 300; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.2,
    t: Math.random() * 6.28,
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  for (var i = 0; i < stars.length; i++) {
    stars[i].t += 0.02;
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(stars[i].t);
    stars[i].x = stars[i].x - 0.2;
    if (stars[i].x < 0) stars[i].x = canvas.width;
    ctx.beginPath();
    ctx.arc(stars[i].x, stars[i].y, stars[i].r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!matchMedia("(prefers-reduced-motion: reduce").matches) {
    requestAnimationFrame(draw);
  }
}
requestAnimationFrame(draw);

document.documentElement.classList.add("js");

var observer = new IntersectionObserver(
  function (entries) {
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        entries[i].target.classList.add("visible");
        observer.unobserve(entries[i].target);
      }
    }
  },
  { threshold: 0.2 }
);
document.querySelectorAll("section").forEach(function (s) {
  observer.observe(s);
});
