// Mobile menu + route station picker. Page works without this script (everything visible).
const btn = document.querySelector<HTMLButtonElement>(".menu-btn");
const nav = document.getElementById("site-nav");
const setMenu = (open: boolean) => {
  btn?.setAttribute("aria-expanded", String(open));
  nav?.classList.toggle("is-open", open);
};
btn?.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

const stations = document.querySelectorAll<HTMLElement>(".route-list .station[data-pick]");
stations.forEach((st) => {
  const b = st.querySelector<HTMLButtonElement>(".station__btn");
  b?.addEventListener("click", () => {
    const on = !st.classList.contains("is-active");
    stations.forEach((o) => { o.classList.remove("is-active"); o.querySelector(".station__btn")?.setAttribute("aria-expanded", "false"); });
    if (on) { st.classList.add("is-active"); b.setAttribute("aria-expanded", "true"); }
  });
});

// header hairline on scroll
const hdr = document.querySelector(".site-header");
const onScroll = () => hdr?.classList.toggle("is-scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
