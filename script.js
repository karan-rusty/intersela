import { makeStars, moveStar, rescale } from "./stars.js";

var canvas = document.getElementById("stars");
var ctx = canvas.getContext("2d");
var stars = [];

function resize() {
  rescale(stars, canvas.width, canvas.height, innerWidth, innerHeight);
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

stars = makeStars(300, canvas.width, canvas.height);

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  for (var i = 0; i < stars.length; i++) {
    moveStar(stars[i], canvas.width);
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(stars[i].t);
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
