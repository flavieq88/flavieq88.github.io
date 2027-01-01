// The photo viewer on the picture pages. A clicked photo opens large, with
// Previous, Next and Close buttons. The arrow keys and Esc work too.
// You don't need to change this file when you add photos.
let photos = [...document.querySelectorAll(".gallery figure")];
let current = 0;

const viewer = document.createElement("dialog");
viewer.className = "viewer";
viewer.innerHTML = `
  <div class="title"><span class="caption"></span> <button class="close">Close</button></div>
  <div class="photo"><img alt=""></div>
  <div class="buttons">
    <button class="previous">&lt; Previous</button>
    <span class="count"></span>
    <button class="next">Next &gt;</button>
  </div>`;
document.body.append(viewer);

function show(number) {
  current = (number + photos.length) % photos.length;   // after the last photo comes the first
  const photo = photos[current];
  const caption = photo.querySelector("figcaption");
  viewer.querySelector("img").src = photo.querySelector("a").href;
  viewer.querySelector("img").alt = photo.querySelector("img").alt;
  viewer.querySelector(".caption").textContent = caption ? caption.textContent : "";
  viewer.querySelector(".count").textContent = (current + 1) + " of " + photos.length;
}

// Marks the vertical photos, so that style.css can show them whole with black on the sides
photos.forEach(photo => {
  const picture = photo.querySelector("img");
  const check = () => picture.classList.toggle("vertical", picture.naturalHeight > picture.naturalWidth);
  picture.addEventListener("load", check);
  check();
});

photos.forEach((photo, number) => {
  photo.querySelector("a").addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;   // still opens in a new tab
    event.preventDefault();
    photos = [...photo.closest(".gallery").querySelectorAll("figure")];   // only this gallery's photos
    viewer.classList.toggle("single", photos.length < 2);
    show(photos.indexOf(photo));
    viewer.showModal();
    viewer.querySelector(photos.length > 1 ? ".next" : ".close").focus();
  });
});

viewer.querySelector(".previous").addEventListener("click", () => show(current - 1));
viewer.querySelector(".next").addEventListener("click", () => show(current + 1));
viewer.querySelector(".close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", event => { if (event.target === viewer) viewer.close(); });   // a click outside
viewer.addEventListener("close", () => photos[current].querySelector("a").focus());
viewer.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft") show(current - 1);
  if (event.key === "ArrowRight") show(current + 1);
});
viewer.classList.toggle("single", photos.length < 2);
