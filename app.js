(function () {
  var FOCUS = 25 * 60,
    BREAK = 5 * 60,
    C = 326.7;
  var left = FOCUS,
    mode = 'Focus',
    running = false,
    timer = null,
    done = 0;
  var timeEl = document.getElementById('time'),
    prog = document.getElementById('prog'),
    modeEl = document.getElementById('mode'),
    toggle = document.getElementById('toggle'),
    countEl = document.getElementById('count');
  function fmt(s) {
    var m = Math.floor(s / 60),
      ss = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (ss < 10 ? '0' : '') + ss;
  }
  function render() {
    timeEl.textContent = fmt(left);
    modeEl.textContent = mode;
    var total = mode === 'Focus' ? FOCUS : BREAK;
    prog.style.strokeDashoffset = C * (1 - left / total);
    countEl.textContent = done;
    toggle.textContent = running ? 'Pause' : 'Start';
  }
  function tick() {
    left--;
    if (left <= 0) {
      if (mode === 'Focus') {
        done++;
        mode = 'Break';
        left = BREAK;
      } else {
        mode = 'Focus';
        left = FOCUS;
      }
    }
    render();
  }
  toggle.addEventListener('click', function () {
    running = !running;
    if (running) {
      timer = setInterval(tick, 1000);
    } else {
      clearInterval(timer);
    }
    render();
  });
  document.getElementById('reset').addEventListener('click', function () {
    clearInterval(timer);
    running = false;
    mode = 'Focus';
    left = FOCUS;
    render();
  });
  render();
})();
