// Fill every .hero[data-w] with a tilted brick wall of red logos (static version of the site's hero).
const R = 2377 / 7320;
document.querySelectorAll(".hero[data-w]").forEach(h => {
  const W = h.clientWidth, H = h.clientHeight, D = Math.hypot(W, H) * 1.05;
  const w = W * parseFloat(h.dataset.w), step = w * R, gap = w * 0.06;
  const wall = document.createElement("div");
  wall.className = "wall";
  wall.style.cssText = `left:${(W - D) / 2}px;top:${(H - D) / 2}px;width:${D}px;height:${D}px;transform:rotate(${h.dataset.rot || -14}deg)`;
  let r = 0, html = "";
  for (let y = -step * 0.5; y < D; y += step, r++)
    for (let x = (r % 2 ? -w * 0.53 : 0) - gap; x < D; x += w + gap)
      html += `<img class="wl" src="../assets/logo.svg" alt="" style="left:${x}px;top:${y}px;width:${w}px">`;
  wall.innerHTML = html;
  h.prepend(wall);
});
