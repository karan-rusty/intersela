var stars = [];

for (var i = 0; i < 300; i++) {
  var s = document.createElement("div");
  s.className = "star";
  s.x = Math.random() * window.innerWidth;
  s.y = Math.random() * window.innerHeight;
  s.style.left = s.x + "px";
  s.style.top = s.y + "px";
  document.body.appendChild(s);
  stars.push(s);
}

setInterval(function () {
  for (var i = 0; i < stars.length; i++) {
    stars[i].x = stars[i].x - 0.2;
    if (stars[i].x < 0) stars[i].x = window.innerWidth;
    stars[i].style.left = stars[i].x + "px";
  }
}, 16);
