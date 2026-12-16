/* 💗 Cute sounds + cute "Back to Envelopes" button
   Add before </body>:  <script src="cute.js"></script>  */
(() => {
  const VOLUME = 0.15; // 0 = silent, 0.3 = louder

  let ctx;
  function note(freq, delay, length) {
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.08, t + length);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(VOLUME, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + length + 0.02);
  }

  const sounds = {
    pop:  [[660, 0, .12], [990, .07, .16]],
    open: [[523, 0, .18], [659, .08, .18], [784, .16, .18], [1047, .24, .3]],
    back: [[880, 0, .14], [587, .09, .2]],
  };

  function play(name) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state !== "running") ctx.resume();
      sounds[name].forEach(n => note(...n));
    } catch (e) {}
  }

  function findClickable(el) {
    const known = el.closest('a, button, summary, select, label, [role="button"], [onclick], input[type="button"], input[type="submit"], .cute-back');
    if (known) return known;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      if (getComputedStyle(e).cursor === "pointer") return e;
    }
    return null;
  }

  // Back button: play the sound first, then let the click continue
  let replaying = false;
  window.addEventListener("click", e => {
    const b = e.target instanceof Element && e.target.closest(".cute-back");
    if (!b || replaying) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    play("back");
    setTimeout(() => { replaying = true; try { b.click(); } finally { replaying = false; } }, 400);
  }, true);

  document.addEventListener("click", e => {
    if (replaying) return;
    if (!(e.target instanceof Element)) return;
    const el = findClickable(e.target);
    if (!el) return;
    const text = (el.textContent || "").toLowerCase();
    play(text.includes("back") ? "back" : text.includes("open") ? "open" : "pop");

    // give the sound a moment to play before changing page
    const a = el.closest("a[href]");
    if (a && !e.defaultPrevented && !a.target && !a.hasAttribute("download") &&
        !e.ctrlKey && !e.metaKey && !e.shiftKey &&
        !a.getAttribute("href").startsWith("#") &&
        /^(https?|file):$/.test(a.protocol)) {
      e.preventDefault();
      setTimeout(() => { location.href = a.href; }, 350);
    }
  });

  const style = document.createElement("style");
  style.textContent = `
    .cute-back {
      position: absolute !important;
      right: auto !important; bottom: auto !important;
      z-index: 9999; box-sizing: border-box !important;
      display: inline-block !important;
      width: max-content !important; height: auto !important; margin: 0 !important;
      padding: 9px 20px !important;
      background: #e86f8f !important; color: #fff !important;
      border: 1.5px dashed #fff !important; border-radius: 999px !important;
      box-shadow: 0 0 0 3px #e86f8f, 0 5px 0 2px #c95775 !important;
      font: 15px/1.3 Consolas, monospace !important;
      text-decoration: none !important; white-space: nowrap;
      cursor: pointer !important;
      transition: transform .2s ease;
    }
    .cute-back:hover  { transform: scale(1.05); }
    .cute-back:active { transform: translateY(3px) scale(.97); }
  `;
  document.head.appendChild(style);

  const isBack = s => /^[^a-z]*back to envelopes?[^a-z]*$/i.test((s || "").trim());
  function decorate() {
    document.querySelectorAll("body *:not(script):not(style)").forEach(el => {
      if (!isBack(el.textContent)) return;
      if ([...el.children].some(c => isBack(c.textContent))) return;
      const target = el.closest('a, button, [role="button"], [onclick]') || el;
      if (!target.classList.contains("cute-back")) {
        target.classList.add("cute-back");
        target.textContent = "Back to Envelopes";
      }
    });
  }
  decorate();
  new MutationObserver(decorate).observe(document.body, { childList: true, subtree: true });

  // show the button only once the letter is open, outside its bottom right corner
  let openedAt = 0;
  function place() {
    requestAnimationFrame(place);
    const btn = document.querySelector(".cute-back");
    const msg = document.getElementById("letter-message");
    if (!btn || !msg) return;
    const box = msg.closest(".letter-text");
    const range = document.createRange();
    range.selectNodeContents(msg);
    const r = range.getBoundingClientRect();
    const open = r.width && !(box && box.classList.contains("hidden"));
    if (!open) openedAt = 0; else if (!openedAt) openedAt = performance.now();
    const ready = open && performance.now() - openedAt > 600;
    btn.style.setProperty("visibility", ready ? "visible" : "hidden", "important");
    if (!ready) return;
    const t = (document.getElementById("letter-title") || msg).getBoundingClientRect();
    const w = msg.getBoundingClientRect().width;
    const frameBottom = (t.top + r.bottom) / 2 + w * 0.84;
    let left = r.right + w * 0.21, top = frameBottom - btn.offsetHeight - w * 0.06;
    if (left + btn.offsetWidth > document.documentElement.clientWidth - 12) {
      left = r.right - btn.offsetWidth; top = frameBottom + 18; // small screens: below
    }
    const o = btn.offsetParent && btn.offsetParent !== document.body
      ? btn.offsetParent.getBoundingClientRect()
      : { left: -scrollX, top: -scrollY };
    btn.style.setProperty("left", (left - o.left) + "px", "important");
    btn.style.setProperty("top", (top - o.top) + "px", "important");
  }
  place();
})();
