// <main class="post" data-tone="ember" data-wall="switch" data-crew="J1" data-path="Right-click|Hand off to agent">
// Draws the wall, seats the crew member on the panel, adds the logo. With ?where the page becomes the "where to click" picture:
// the path replaces the headline and the element marked data-ring gets a ring.
{
  const main = document.querySelector("main"), d = main.dataset, where = location.search === "?where", wall = document.createElement("div");
  wall.className = "fill"; document.body.prepend(wall);
  const ui = main.querySelector(".ui"), head = main.querySelector(".head");
  if (d.crew && ui) { ui.insertAdjacentHTML("afterbegin", `<img class="crew" src="${K.animal(d.crew)}">`); }
  if (where) {
    main.classList.add("where");
    head.innerHTML = `<div class="path">${d.path.split("|").map((x) => `<b>${x}</b>`).join("")}</div>`;
    main.querySelectorAll("[data-ring]").forEach((el) => { el.style.position = "relative"; el.insertAdjacentHTML("beforeend", '<span class="ring"></span>'); });
  }
  const sign = document.createElement("div"); sign.className = "sign-off lockup"; sign.innerHTML = `${K.mark("currentColor")}<span>ceruden</span>`; main.append(sign);
  document.body.insertAdjacentHTML("beforeend", '<div class="grain"></div>');
  window.ready = K.fonts().then(() => K.relief(wall, { tone: d.tone, text: d.wall, size: K.kind === "wide" ? 250 : 290, lamp: [0.42, -0.1], height: .6, ambient: .58 }));
}
