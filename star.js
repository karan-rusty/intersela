function makeStars(count, width, height, rand = Math.random) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({ x: rand() * width, y: rand() * height, r: rand() * 1.2, t: rand() * 2.28 });
  }
  return stars;
}

function moveStar(star, width, speed = 0.2) {
  star.x = (star.x - speed + width) % width;
  star.t += 0.02;
}

function rescale(stars, oldW, oldH, newW, newH) {
  for (const s of stars) {
    s.x = (s.x * newW) / oldW;
    s.y = (s.y * newH) / oldH;
  }
}

if (typeof document !== "undefined") {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];

  const resize = () => {
    const oldW = canvas.width;
    const oldH = canvas.height;
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    rescale(stars, oldW, oldH, canvas.width, canvas.height);
  };
  resize();
  addEventListener(("resize"), resize);
  stars = makeStars(300, canvas.width, canvas.height);

  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";
    for (const s of stars) {
      if (!still) moveStar(s, canvas.width);
      ctx.globalAlpha = 0.5 + 0.5 * Math.sin(s.t);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!still) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

if (typeof module !== "undefined") module.exports = { makeStars, moveStar, rescale };
