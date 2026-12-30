// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Lights go out room by room, somebody goes to check, and then the wrong switch
  const wf = [...document.querySelectorAll(".wf")];
  function scene(p) {
    const off = part(p, 0.22, 0.3), on = part(p, 0.78, 0.8), k = off < 1 ? 1 - off : on; wf.forEach((w, i) => { const l = on > 0.5 || p < 0.23 + i * 0.012; w.setAttribute("fill", l ? "#ffd766" : "#123f4d"); });
    $("kn").setAttribute("transform", `translate(${-62 + 124 * k} 0)`); $("tk").setAttribute("fill", k > 0.5 ? "#ffc83d" : "#2b7a8c");
    const e = p > 0.4 && p < 0.785, w = part(p, 0.5, 0.74); $("eq").style.opacity = e && w < 0.05 ? 1 : 0; $("eq").setAttribute("transform", `translate(462 218) scale(1 ${p > 0.45 && p < 0.455 ? 0.1 : 1})`);
    const F = [[462, 214], [300, 214], [138, 214], [138, 344], [300, 344], [462, 344]], q = w * 5, i = Math.min(4, Math.floor(q)), t = q - i, x = F[i][0] + (F[i + 1][0] - F[i][0]) * t, y = F[i][1] + (F[i + 1][1] - F[i][1]) * t; const vis = F.some((f) => Math.abs(f[0] - x) < 26 && Math.abs(f[1] - y) < 26 && f[0] + f[1] !== 644);
    $("eq").style.opacity = e && vis ? 1 : 0; $("eq").setAttribute("transform", `translate(${x} ${y})`); $("pp").style.opacity = on > 0.5 || p < 0.23 ? 1 : 0; $("pp").setAttribute("transform", on > 0.5 ? "translate(462 344)" : "translate(462 214)");
    $("mo").style.opacity = part(p, 0.82, 0.86); $("mo").setAttribute("transform", `translate(${150 + Math.sin(p * 70) * 44} ${240 + Math.cos(p * 96) * 40}) rotate(${Math.sin(p * 200) * 20})`);
  }
  const AT = [0, 0.24, 0.5, 0.76]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
