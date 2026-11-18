/* Loads a YouTube video only when its play button is pressed, so a page with many videos stays fast
   and no request goes to YouTube until the visitor chooses to watch. */
(() => {
  document.querySelectorAll('.video-embed[data-video-id]').forEach((box) => {
    const button = box.querySelector('.video-play');
    if (!button) return;
    button.addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(box.dataset.videoId)}?autoplay=1&rel=0`;
      frame.title = box.dataset.title || 'Video';
      frame.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen';
      frame.allowFullscreen = true;
      box.replaceChildren(frame);
    });
  });
})();
