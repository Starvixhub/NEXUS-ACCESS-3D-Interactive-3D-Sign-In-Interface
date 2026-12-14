const scene = document.querySelector("#scene");
const card = document.querySelector("#card");
const toggle = document.querySelector("#toggle");
const password = document.querySelector("#password");
const form = document.querySelector("#loginForm");
const toast = document.querySelector("#toast");

let tx = 0;
let ty = 0;
let rx = 0;
let ry = 0;

scene.addEventListener("pointermove", (event) => {
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;

  tx = (x - .5) * 2;
  ty = (y - .5) * 2;
});

function animate() {
  rx += (ty * -5 - rx) * .06;
  ry += (tx * 7 - ry) * .06;

  card.style.transform =
    `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(28px)`;

  requestAnimationFrame(animate);
}

scene.addEventListener("pointerleave", () => {
  tx = 0;
  ty = 0;
});

toggle.addEventListener("click", () => {
  const visible = password.type === "text";
  password.type = visible ? "password" : "text";
  toggle.textContent = visible ? "SHOW" : "HIDE";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  toast.classList.remove("show");
  void toast.offsetWidth;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 2800);
});

animate();
