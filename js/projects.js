// "Read more" on the project cards. It opens the project in a bigger window, with the
// text inside <details> added. Esc, Close or a click outside closes it.
// You don't need to change this file when you add projects.
const projectWindow = document.createElement("dialog");
projectWindow.className = "viewer project";
projectWindow.innerHTML = `
  <div class="title"><span class="name"></span> <button class="close">Close</button></div>
  <div class="content"></div>`;
document.body.append(projectWindow);

document.querySelectorAll(".card details").forEach(details => {
  const card = details.closest(".card");
  details.querySelector("summary").addEventListener("click", event => {
    event.preventDefault();
    const copy = card.cloneNode(true);
    projectWindow.querySelector(".name").textContent = copy.querySelector("h2").textContent;
    copy.querySelector("h2").remove();
    copy.querySelector("summary").remove();
    const more = copy.querySelector("details");
    more.replaceWith(...more.childNodes);
    projectWindow.querySelector(".content").replaceChildren(...copy.childNodes);
    projectWindow.showModal();
    projectWindow.querySelector(".content").scrollTop = 0;
  });
});

projectWindow.querySelector(".close").addEventListener("click", () => projectWindow.close());
projectWindow.addEventListener("click", event => { if (event.target === projectWindow) projectWindow.close(); });
