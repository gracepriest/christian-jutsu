/* Loads a YouTube video only when its play button is pressed, so a page with many videos stays fast
   and no request goes to YouTube until the visitor chooses to watch. */
(() => {
  // Listens on the document so it also works for videos rendered later, such as on the Beliefs page.
  document.addEventListener('click', (event) => {
    const box = event.target.closest('.video-play')?.closest('.video-embed[data-video-id]');
    if (!box) return;
    const frame = document.createElement('iframe');
    // A playlist starts at the given video and lets the visitor move through the rest.
    const list = box.dataset.playlistId ? `&list=${encodeURIComponent(box.dataset.playlistId)}` : '';
    frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.videoId)}?autoplay=1&rel=0${list}`;
    frame.title = box.dataset.title || 'Video';
    frame.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    box.replaceChildren(frame);
  });
})();
