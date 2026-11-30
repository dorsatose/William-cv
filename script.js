// Tell the CSS where the mouse is, so the purple light can follow it.
document.addEventListener("mousemove", function (event) {
  document.body.style.setProperty("--x", event.clientX + "px");
  document.body.style.setProperty("--y", event.clientY + "px");
});
