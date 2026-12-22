let stopActiveDemo;

for (const demo of document.querySelectorAll('[data-demo]')) {
  const image = demo.querySelector('img');
  const button = demo.querySelector('button');
  const status = demo.querySelector('[role="status"]');
  const poster = image.getAttribute('src');

  const stop = () => {
    stopActiveDemo = undefined;
    image.src = poster;
    button.textContent = button.dataset.play;
    status.textContent = '';
  };

  button.addEventListener('click', () => {
    if (stopActiveDemo === stop) {
      stop();
      return;
    }

    stopActiveDemo?.();
    stopActiveDemo = stop;
    button.textContent = button.dataset.stop;
    status.textContent = button.dataset.loading;
    image.src = button.dataset.gif;
  });

  image.addEventListener('load', () => {
    if (stopActiveDemo === stop) {
      status.textContent = '';
    }
  });

  image.addEventListener('error', () => {
    if (stopActiveDemo === stop) {
      stop();
      status.textContent = button.dataset.error;
    }
  });

  button.hidden = false;
}
