export function makeStars(count, width, height, rand = Math.random) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({ x: rand() * width, y: rand() * height, r: rand() * 1.2, t: rand() * 2.28 });
  }
  return stars;
}

export function moveStar(star, width, speed = 0.2) {
  star.x = (star.x - speed) % width;
  star.t += 0.02;
}

export function rescale(stars, oldW, newW, newH) {
  for (const s of stars) {
    s.x = (s.x * newW) / oldW;
    s.y = (s.y * newH) / oldH;
  }
}
