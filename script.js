{
  const $ = (id) => document.getElementById(id);
  // Pull cord
  $("cord").onclick = () => {
    const on = $("room").classList.toggle("lit"); $("cord").setAttribute("aria-pressed", on);
    $("mood").textContent = on ? "Better. Now you can see the dust." : "It's dark in here.";
    const h = document.querySelector(".hang"); h.classList.remove("tug"); void h.offsetWidth; h.classList.add("tug");
  };
  // Colour temperature, blended between known whites
  const stops = [[2000, [255, 137, 14]], [2700, [255, 169, 87]], [3500, [255, 196, 137]], [4500, [255, 219, 186]], [5500, [255, 236, 224]], [6500, [255, 249, 253]]];
  const say = [[2000, "Candle. For long dinners."], [2600, "Warm white. Living rooms and bedrooms."], [3400, "Neutral. Kitchens and hallways."], [4500, "Cool white. Desks and workshops."], [5800, "Daylight. For seeing every crumb."]];
  const paint = () => {
    const k = +$("k").value, i = Math.max(1, stops.findIndex((s) => s[0] >= k)), [a, x] = stops[i - 1], [b, y] = stops[i], f = (k - a) / (b - a);
    $("warm").style.setProperty("--w", `rgb(${x.map((c, n) => Math.round(c + (y[n] - c) * f))})`);
    $("kv").textContent = `${k} K`; $("kt").textContent = say.filter(([s]) => k >= s).pop()[1];
  };
  $("k").oninput = paint; paint();
}
