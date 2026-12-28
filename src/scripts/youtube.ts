// Click-to-play: nothing loads from YouTube until the visitor asks for it.
for (const box of document.querySelectorAll<HTMLElement>("[data-youtube]")) {
  box.querySelector("button")!.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.src = `https://www.youtube-nocookie.com/embed/${box.dataset.youtube}?autoplay=1&rel=0`;
    frame.title = box.dataset.title ?? "Video";
    frame.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture";
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
    frame.focus();
  });
}
export {};
