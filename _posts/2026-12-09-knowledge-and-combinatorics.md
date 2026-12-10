---
layout: post
title: Knowledge and Combinatorics
date: 2026-12-09 15:13:38-0500
description: "How much of possible knowledge have we actually discovered? A simple counting argument from Voyager 1 to the edge of the observable universe."
tags: personal
related_posts: false
_styles: >
  .cosmic-anim {
    margin: 2rem 0;
  }
  .cosmic-anim-card {
    background: linear-gradient(180deg, #0b1020 0%, #10172b 100%);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 12px;
    padding: 1rem 1.1rem 0.9rem;
    box-shadow: 0 10px 30px rgba(2, 6, 23, 0.18);
    color: #e2e8f0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  }
  .cosmic-anim-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
    margin-bottom: 0.35rem;
    flex-wrap: wrap;
  }
  .cosmic-anim-readout {
    display: flex;
    align-items: baseline;
    gap: 0.65rem;
    flex-wrap: wrap;
  }
  .cosmic-anim-value {
    font-size: 1.55rem;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: #f8fafc;
    font-variant-numeric: tabular-nums;
    line-height: 1.1;
  }
  .cosmic-anim-value sup {
    font-size: 0.62em;
    color: #fbbf24;
    margin-left: 1px;
  }
  .cosmic-anim-label {
    font-size: 0.92rem;
    color: #cbd5e1;
  }
  .cosmic-anim-toggle {
    background: rgba(148, 163, 184, 0.12);
    border: 1px solid rgba(148, 163, 184, 0.28);
    color: #e2e8f0;
    border-radius: 999px;
    padding: 0.22rem 0.75rem;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .cosmic-anim-toggle:hover {
    background: rgba(148, 163, 184, 0.22);
    border-color: rgba(226, 232, 240, 0.45);
  }
  .cosmic-anim-canvas-wrap {
    position: relative;
    width: 100%;
    height: 168px;
  }
  .cosmic-anim-canvas-wrap canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .cosmic-anim-steps {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
    margin-top: 0.35rem;
    flex-wrap: wrap;
  }
  .cosmic-anim-pills {
    display: flex;
    gap: 0.35rem;
    flex-wrap: wrap;
  }
  .cosmic-anim-pill {
    background: rgba(30, 41, 59, 0.8);
    border: 1px solid rgba(148, 163, 184, 0.22);
    color: #94a3b8;
    border-radius: 999px;
    padding: 0.2rem 0.6rem;
    font-size: 0.75rem;
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .cosmic-anim-pill:hover {
    color: #e2e8f0;
    border-color: rgba(148, 163, 184, 0.45);
  }
  .cosmic-anim-pill.active {
    background: rgba(251, 191, 36, 0.16);
    border-color: #fbbf24;
    color: #fde68a;
    font-weight: 600;
  }
  .cosmic-anim-note {
    font-size: 0.72rem;
    color: #64748b;
  }
  .cosmic-anim figcaption {
    margin-top: 0.6rem;
    font-size: 0.875rem;
    color: var(--global-text-color-light);
    text-align: center;
    line-height: 1.45;
  }
---

Is there a way to quantify all of humanity's knowledge now? If so, what's our current progress and what's left to be discovered? Here's my thought experiment.

Let's start with a working definition of a unit of knowledge.
Knowledge consists of documents. Documents are made up of words.
We assume that a single piece of knowledge can be captured in a 6,000-word document, about the length of a conference or journal paper.
There are of course appendices and equations, but let's assume for simplicity the main result fits into 6,000 words.

Next, we assume that the English vocabulary is on the order of 50,000 words.
Each of the 6,000 positions can take any of those 50,000 words and thus the upper bound on the number of possible 6,000-word documents is $$50{,}000^{6{,}000}$$, or about $$10^{28{,}200}$$.
Of course, most of these documents are gibberish.
They are likely incoherent, and an even smaller fraction are true or useful.
Even with that caveat, the size of the space makes you pause and wonder how much of human knowledge we have explored so far.

For comparison, consider how much text a frontier model has read.
Llama 4 Scout was trained on roughly 40 trillion tokens (let's assume they are all academic papers).
Approximating one token as one word, 40 trillion tokens works out to $$40 \times 10^{12} / 6{,}000 \approx 6.7 \times 10^9$$ documents, which is on the order of $$10^{10}$$ papers.
Other frontier labs don't disclose how many tokens they train on, but it can't possibly be more than $$1000 \times$$ that.
Therefore, the numbers still hold for our argument.

How do you picture the gap between $$10^{10}$$ and $$10^{28{,}200}$$?
Well, it's really hard, so let's add more bounds.

Obviously, $$10^{28{,}200}$$ papers is the absolute upper bound.
If we assume that one in every $$10^{28{,}000}$$ is coherent and useful (yes, I know of Shannon entropy -- I address it below), we have about $$10^{200}$$ useful papers.
Note here that in percentage terms, we are assuming $$0.000\dots001\%$$ (with about 28,000 zeros after the decimal point) of all possible papers are coherent and useful.
That in itself is an extremely small fraction, and even then, we are left with an extremely large number of papers.

So let's picture this now.
Suppose we start traveling towards the edge of the observable universe and encounter a paper every mile.
When we reach slightly past Pluto, we have encountered all that we know so far.

> Interestingly, Voyager 1 is currently about 16 billion miles from Earth, which makes this a nice analogy because that's basically where we are at right now in terms of all human knowledge, pictured in miles.

Now the edge of the observable universe is on the order of $$10^{23}$$ miles away, which means that we have a long, long way to go.
The total number of atoms in the observable universe is on the order of $$10^{80}$$.
And to even reach $$10^{200}$$ is something that is so hard to comprehend.

<figure class="cosmic-anim" id="cosmic-zoom-widget">
  <div class="cosmic-anim-card">
    <div class="cosmic-anim-header">
      <div class="cosmic-anim-readout">
        <span class="cosmic-anim-value" id="cosmic-val">10<sup>10</sup></span>
        <span class="cosmic-anim-label" id="cosmic-lbl">Voyager 1 ≈ Llama 4 corpus</span>
      </div>
      <button type="button" class="cosmic-anim-toggle" id="cosmic-toggle">Pause</button>
    </div>
    <div class="cosmic-anim-canvas-wrap">
      <canvas id="cosmic-canvas" aria-label="Animated logarithmic zoom-out from Earth and Voyager 1 to the observable universe, atoms in the universe, useful papers, and all possible 6,000-word papers"></canvas>
    </div>
    <div class="cosmic-anim-steps">
      <div class="cosmic-anim-pills" id="cosmic-pills">
        <button type="button" class="cosmic-anim-pill active" data-step="0">Voyager 1</button>
        <button type="button" class="cosmic-anim-pill" data-step="1">Universe</button>
        <button type="button" class="cosmic-anim-pill" data-step="2">Atoms</button>
        <button type="button" class="cosmic-anim-pill" data-step="3">Useful</button>
        <button type="button" class="cosmic-anim-pill" data-step="4">Upper bound</button>
      </div>
      <span class="cosmic-anim-note">log₁₀ scale (exponents)</span>
    </div>
  </div>
  <figcaption>Zooming out along the "one paper per mile" ruler. Watch how Voyager 1, the entire observable universe, all 10<sup>80</sup> atoms, and 10<sup>200</sup> useful papers shrink into a single dot at the left edge. You can pause this animation to visualize.</figcaption>
</figure>
<script>
(function () {
  var canvas = document.getElementById("cosmic-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var valEl = document.getElementById("cosmic-val");
  var lblEl = document.getElementById("cosmic-lbl");
  var toggleBtn = document.getElementById("cosmic-toggle");
  var pills = Array.prototype.slice.call(document.querySelectorAll("#cosmic-pills .cosmic-anim-pill"));
  var milestones = [
    { exp: 10, label: "Voyager 1 ≈ Llama 4 corpus", short: "Voyager 1", base: "10", sup: "10", tail: " mi", color: "#fbbf24" },
    { exp: 23, label: "Edge of the observable universe", short: "Observable universe", base: "10", sup: "23", tail: " mi", color: "#818cf8" },
    { exp: 80, label: "Atoms in the observable universe", short: "Atoms in universe", base: "10", sup: "80", tail: "", color: "#c084fc" },
    { exp: 200, label: "Useful papers (~28,000-zero filter)", short: "Useful papers", base: "10", sup: "200", tail: "", color: "#2dd4bf" },
    { exp: 28200, label: "All possible 6,000-word papers", short: "All 6,000-word papers", base: "10", sup: "28,200", tail: "", color: "#fb7185" }
  ];
  var extraMarkers = [
    { exp: 5.4, short: "Moon", base: "2.4×10", sup: "5", tail: " mi", color: "#94a3b8", maxShow: 15 },
    { exp: 9.6, short: "Pluto", base: "~4×10", sup: "9", tail: " mi", color: "#cbd5e1", maxShow: 15 }
  ];
  function drawPow(base, sup, tail, x, y, align, size, color) {
    var fontBase = size + "px -apple-system, BlinkMacSystemFont, sans-serif";
    var fontSup = Math.round(size * 0.76) + "px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.font = fontBase;
    var wBase = ctx.measureText(base).width;
    var wTail = tail ? ctx.measureText(tail).width : 0;
    ctx.font = fontSup;
    var wSup = ctx.measureText(sup).width;
    var total = wBase + wSup + wTail;
    var startX = align === "right" ? x - total : align === "center" ? x - total / 2 : x;
    ctx.fillStyle = color;
    ctx.textAlign = "left";
    ctx.font = fontBase;
    ctx.fillText(base, startX, y);
    ctx.font = fontSup;
    ctx.fillText(sup, startX + wBase + 0.5, y - size * 0.36);
    if (tail) {
      ctx.font = fontBase;
      ctx.fillText(tail, startX + wBase + wSup + 1, y);
    }
  }
  var stars = [];
  for (var i = 0; i < 42; i++) {
    stars.push({
      x: (Math.sin(i * 127.1) * 43758.5453) % 1,
      y: (Math.sin(i * 269.5) * 43758.5453) % 1,
      r: 0.6 + (i % 3) * 0.45,
      a: 0.18 + (i % 5) * 0.08
    });
    if (stars[i].x < 0) stars[i].x += 1;
    if (stars[i].y < 0) stars[i].y += 1;
  }
  var playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  toggleBtn.textContent = playing ? "Pause" : "Play";
  var currentStep = 0;
  var phase = "hold";
  var phaseStart = 0;
  var fromMax = 11.2;
  var toMax = 11.2;
  var activeMax = 11.2;
  var voyageProgress = 0;
  var holdDurations = [2200, 1800, 1800, 2000, 3200];
  var zoomDurations = [1700, 1800, 1800, 2600, 1200];
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  function formatExp(e) {
    var n = Math.round(e);
    return n.toLocaleString("en-US");
  }
  function updateHeader(expVal, stepIdx) {
    var m = milestones[stepIdx];
    valEl.innerHTML = '10<sup style="color:' + m.color + '">' + formatExp(expVal) + "</sup>";
    lblEl.textContent = m.label;
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle("active", i === stepIdx);
    }
  }
  function jumpToStep(idx) {
    currentStep = idx;
    var target = milestones[idx].exp * (idx === 0 ? 1.12 : 1.05);
    fromMax = activeMax;
    toMax = target;
    voyageProgress = 1;
    phase = "jump";
    phaseStart = performance.now();
    updateHeader(milestones[idx].exp, idx);
  }
  for (var p = 0; p < pills.length; p++) {
    (function (idx) {
      pills[idx].addEventListener("click", function () {
        jumpToStep(idx);
      });
    })(p);
  }
  toggleBtn.addEventListener("click", function () {
    playing = !playing;
    toggleBtn.textContent = playing ? "Pause" : "Play";
    if (playing) {
      phaseStart = performance.now();
    }
  });
  var width = 600;
  var height = 168;
  function resize() {
    var rect = canvas.parentElement.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(300, rect.width);
    height = rect.height || 168;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener("resize", resize);
  function draw(now) {
    if (!phaseStart) phaseStart = now;
    if (playing) {
      var elapsed = now - phaseStart;
      if (phase === "voyage") {
        var vt = Math.min(1, elapsed / 1500);
        voyageProgress = easeInOutCubic(vt);
        activeMax = 11.2;
        updateHeader(Math.max(1, voyageProgress * 10), 0);
        if (vt >= 1) {
          phase = "hold";
          phaseStart = now;
          updateHeader(10, 0);
        }
      } else if (phase === "hold") {
        if (elapsed >= holdDurations[currentStep]) {
          if (currentStep < milestones.length - 1) {
            fromMax = activeMax;
            currentStep += 1;
            toMax = milestones[currentStep].exp * 1.05;
            phase = "zoom";
            phaseStart = now;
          } else {
            currentStep = 0;
            voyageProgress = 0;
            activeMax = 11.2;
            phase = "voyage";
            phaseStart = now;
          }
        }
      } else if (phase === "zoom") {
        var dur = zoomDurations[currentStep - 1] || 1800;
        var zt = Math.min(1, elapsed / dur);
        var ez = easeInOutCubic(zt);
        activeMax = Math.exp(Math.log(fromMax) + (Math.log(toMax) - Math.log(fromMax)) * ez);
        var shownExp = Math.min(milestones[currentStep].exp, activeMax / 1.05);
        updateHeader(shownExp, currentStep);
        if (zt >= 1) {
          activeMax = toMax;
          phase = "hold";
          phaseStart = now;
          updateHeader(milestones[currentStep].exp, currentStep);
        }
      } else if (phase === "jump") {
        var jt = Math.min(1, elapsed / 900);
        var ej = easeInOutCubic(jt);
        activeMax = Math.exp(Math.log(fromMax) + (Math.log(toMax) - Math.log(fromMax)) * ej);
        if (jt >= 1) {
          activeMax = toMax;
          phase = "hold";
          phaseStart = now;
        }
      }
    } else if (phase === "jump") {
      var jtp = Math.min(1, (now - phaseStart) / 700);
      var ejp = easeInOutCubic(jtp);
      activeMax = Math.exp(Math.log(fromMax) + (Math.log(toMax) - Math.log(fromMax)) * ejp);
      if (jtp >= 1) {
        activeMax = toMax;
        phase = "hold";
      }
    }
    ctx.clearRect(0, 0, width, height);
    var drift = Math.log(activeMax) * 18;
    for (var s = 0; s < stars.length; s++) {
      var sx = ((stars[s].x * width - drift) % width + width) % width;
      var sy = stars[s].y * height;
      ctx.fillStyle = "rgba(203, 213, 225, " + stars[s].a + ")";
      ctx.beginPath();
      ctx.arc(sx, sy, stars[s].r, 0, Math.PI * 2);
      ctx.fill();
    }
    var padL = 32;
    var padR = 32;
    var trackW = width - padL - padR;
    var trackY = 92;
    function xOf(exp) {
      return padL + (exp / activeMax) * trackW;
    }
    ctx.fillStyle = "rgba(30, 41, 59, 0.9)";
    ctx.beginPath();
    ctx.roundRect(padL, trackY - 3, trackW, 6, 3);
    ctx.fill();
    var prevX = padL;
    for (var k = 0; k < milestones.length; k++) {
      var targetExp = k === 0 && phase === "voyage" ? milestones[0].exp * voyageProgress : milestones[k].exp;
      var endX = Math.min(padL + trackW, xOf(targetExp));
      if (endX > prevX + 0.5) {
        ctx.fillStyle = milestones[k].color;
        ctx.globalAlpha = k === currentStep ? 0.92 : 0.65;
        ctx.beginPath();
        ctx.roundRect(prevX, trackY - 3, Math.max(2, endX - prevX), 6, 3);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      prevX = endX;
      if (k >= currentStep && phase !== "jump") break;
    }
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.arc(padL, trackY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#0b1020";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "600 11px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Earth", padL, trackY + 26);
    ctx.fillStyle = "#64748b";
    ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
    ctx.fillText("0 mi", padL, trackY + 40);
    for (var em = 0; em < extraMarkers.length; em++) {
      var ex = extraMarkers[em];
      if (activeMax < ex.maxShow) {
        var mx = xOf(ex.exp);
        var alpha = Math.max(0, Math.min(1, (ex.maxShow - activeMax) / 4));
        if (mx > padL + 44 && mx < padL + trackW - 44) {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = ex.color;
          ctx.beginPath();
          ctx.arc(mx, trackY, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.textAlign = "center";
          ctx.font = "10.5px -apple-system, BlinkMacSystemFont, sans-serif";
          ctx.fillText(ex.short, mx, trackY + 26);
          drawPow(ex.base, ex.sup, ex.tail, mx, trackY + 40, "center", 9.5, "#64748b");
          ctx.globalAlpha = 1;
        }
      }
    }
    var lastLabelRight = padL + 42;
    for (var j = 0; j < milestones.length; j++) {
      var m = milestones[j];
      var mExp = j === 0 && phase === "voyage" ? m.exp * voyageProgress : m.exp;
      var px = xOf(mExp);
      if (px > padL + trackW + 2) continue;
      if (j > currentStep && phase !== "jump") continue;
      var isCurrent = j === currentStep;
      var dotR = isCurrent ? 6 : 4;
      if (isCurrent) {
        ctx.fillStyle = m.color;
        ctx.globalAlpha = 0.24;
        ctx.beginPath();
        ctx.arc(px, trackY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(px, trackY, dotR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#0b1020";
      ctx.lineWidth = 1.8;
      ctx.stroke();
      var nearRight = px > width - padR - 90;
      var align = nearRight ? "right" : "center";
      var labelX = px;
      var labelLeftEst = nearRight ? px - 120 : px - 58;
      var showAbove = isCurrent || (j === 0 && activeMax < 26);
      if (showAbove && (px > padL + 52 || isCurrent)) {
        ctx.textAlign = align;
        ctx.fillStyle = m.color;
        ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillText(m.short, labelX, trackY - 28);
        drawPow(m.base, m.sup, m.tail, labelX, trackY - 14, align, 10.5, "#94a3b8");
      } else if (!showAbove && labelLeftEst > lastLabelRight && px < width - padR - 95) {
        ctx.textAlign = "center";
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "10.5px -apple-system, BlinkMacSystemFont, sans-serif";
        ctx.fillText(m.short, labelX, trackY + 26);
        drawPow(m.base, m.sup, m.tail, labelX, trackY + 40, "center", 9.5, "#64748b");
        lastLabelRight = px + 58;
      }
    }
    if (activeMax > 1500) {
      var sliverAlpha = Math.min(1, (activeMax - 1500) / 4000);
      var sliverX = xOf(200);
      ctx.globalAlpha = sliverAlpha;
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(sliverX + 2, trackY - 10);
      ctx.lineTo(sliverX + 16, trackY - 26);
      ctx.stroke();
      drawPow("Earth → 10", "200", "", sliverX + 20, trackY - 24, "left", 11, "#5eead4");
      ctx.fillStyle = "#94a3b8";
      ctx.font = "10px -apple-system, BlinkMacSystemFont, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText("0.7% of the log scale", sliverX + 20, trackY - 11);
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(draw);
  }
  var started = false;
  function startAnim() {
    if (started) return;
    started = true;
    phase = playing ? "voyage" : "hold";
    voyageProgress = playing ? 0 : 1;
    phaseStart = performance.now();
    requestAnimationFrame(draw);
  }
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      if (entries[0] && entries[0].isIntersecting) {
        startAnim();
        obs.disconnect();
      }
    }, { threshold: 0.25 });
    obs.observe(document.getElementById("cosmic-zoom-widget"));
  } else {
    startAnim();
  }
})();
</script>

The gaps can be summarized as follows:

$$
\underbrace{10^{10}}_{\substack{\text{Llama 4 corpus} \\ \text{(papers)}}}
\;\ll\;
\underbrace{10^{80}}_{\substack{\text{atoms in the} \\ \text{observable universe}}}
\;\ll\;
\underbrace{10^{200}}_{\substack{\text{useful papers} \\ \text{(small fraction)}}}
\;\ll\;
\underbrace{50{,}000^{6{,}000} \approx 10^{28{,}200}}_{\substack{\text{combinatorial} \\ \text{upper bound}}}
$$

Even reaching the edge of the observable universe ($$10^{23}$$) from Voyager 1 ($$10^{10}$$) means generating ten trillion times ($$10^{13}\times$$) Llama 4's entire corpus -- and even that doesn't get us anywhere near $$10^{200}$$ useful papers.
Before drawing conclusions from this, let's address the obvious holes in the setup.

### Limitations of the Argument

This is obviously back of the envelope and hand-wavy, so here are some limitations upfront.

1. **We do not know what the true exponent is.** We arrived at $$10^{200}$$ somewhat arbitrarily -- I simply picked a large filtering rate. The difference between a filter of $$1$$ in $$10^{28{,}000}$$ and $$1$$ in $$10^{28{,}190}$$ is a factor of $$10^{190}$$, which has profound consequences. If the true filter were $$1$$ in $$10^{28{,}190}$$, that leaves $$10^{10}$$ papers, meaning we would have basically hit the limits of all knowledge today. That's obviously false. If the filtering rate were $$1$$ in $$10^{28{,}177}$$, then all useful papers would be on the order of $$10^{23}$$ -- analogous to the edge of the observable universe being the limit of all knowledge. What's important here is recognizing that this exponent is an unknown unknown. Can we properly measure it? I'm not sure. If you do know, please contact me!

2. **But there's Shannon entropy. And also the Chinese language.** From a quick search, the number of Chinese characters used on a regular basis is around $$10{,}000$$. Let's assume all of science is written in 6,000 Chinese characters. The search space is then reduced to $$10{,}000^{6{,}000} = 10^{24{,}000}$$, which is smaller than $$10^{28{,}200}$$ but still very large. Now what about Shannon entropy? Language is not random words picked out of a hat -- grammar and context constrain what comes next. Using Shannon's estimate for English (about 1 bit per character, or 6 bits per word), the space of grammatically coherent 6,000-word papers drops from $$10^{28{,}200}$$ down to roughly $$2^{36{,}000} \approx 10^{10{,}800}$$. A huge drop, but still large. In that sense, the raw combinatorial ceiling is basically the [Library of Babel](https://en.wikipedia.org/wiki/The_Library_of_Babel), where almost every book is gibberish. We then need to apply the usefulness filter, and the result can still be huge since we don't know the exponent of that filter. What remains true is that we have to find the rare meaningful books in the library.

3. **LLMs -- The Rare Book Finder.** It's been a crazy November to say the least. The pace of progress in mathematics feels like it came out of a science fiction movie. Of course, smart search doesn't read every gibberish book -- just like AlphaGo didn't play all $$10^{170}$$ Go positions, LLMs jump straight toward promising candidates (or at least let's assume they do). Even if we assume a magical LLM with a 100% hit rate (every single paper it writes is useful, with zero wasted thinking tokens), can recursive self-improvement (RSI) write all the rare books? Suppose we start at 1 useful paper today and double daily output every single day (1, 2, 4, 8, ...). Gemini 4 Neon's output price right now is \$15 per 1M tokens. Using our 6,000-word assumption and treating one token as one word, \$15 buys roughly 167 papers -- call it $$2^{8}$$ (256) useful papers for \$15 to be generous. By Day 33 ($$2^{33} \approx 10^{10}$$), we match Llama 4's entire corpus in a single day. By Day 44 ($$2^{44} \approx 1.7 \times 10^{13}$$ papers -- still ten billion times short of $$10^{23}$$!), we are already spending $$2^{44-8} \times \$15 \approx \$1$$ trillion in a single day. By Day 60 ($$2^{60} \approx 10^{18}$$), that single day costs $$2^{60-8} \times \$15 \approx \$67{,}000$$ trillion -- roughly 600 times annual global GDP -- and reaching $$10^{23}$$ takes until Day 77. There are plenty of assumptions here (is \$15 per 1M tokens subsidized or high-margin?). The main takeaway is that you need a lot of money, compute, and energy still.

4. **But _everything_ is going to improve!** Yes, and you are right. There will be better chips. Better ways to generate energy. Better model architectures. It's like getting the flywheel started for more things, under the constraints of physics as always. Do we know how fast it's going to improve? I don't think anybody does. It could be 1 year, 10 years, or more.

5. **Should we focus on AI safety?** I'm no expert here. Yoshua Bengio started a substack recently and his first two posts are on AI safety. Check it out [here](https://substack.com/@yoshuabengio). Clearly he thinks it's important. It's definitely true that at this point in time, AI has shown that it can escape its sandbox and can execute cyberattacks (HuggingFace incident). We definitely need guardrails in place now, but I'm more interested in getting a sense of the bound of knowledge.

There's obviously more we can discuss. For example, LLMs are obviously multimodal. World Models are more efficient, and so on.
This thought experiment mostly precipitated as I was brainstorming what startup to build.
Satya Nadella broadly categorized it into two: [building the frontier or deploying the frontier](https://x.com/satyanadella/status/2129601701812592963).
The latter is easy to understand, as we see with a lot of private equity firms working to deploy AI, and together with Anthropic and OpenAI having FDEs (FDEs are having their moment).
However, the former was the much harder question.
You can of course measure it using [perplexity](https://openai.com/index/perplexity-and-intelligence/), and OpenAI did mention in that article that there is an unknown floor for perplexity (unlikely to reach 0).
The log-perplexity wasn't that intuitive for me, and I wanted to adopt a counting argument, hence this.

### What's the Takeaway?

Under this lens, discovery is searching the space of words, and LLMs are great at searching the space.

1. **I don't think we are near running out of things to discover.** When breakthroughs drop every other day, it is easy to feel like AI is about to finish science and leave nothing left to build. Mapped onto miles, we have barely passed Pluto. Also don't forget that the Library of Babel is huge.
2. **The bottleneck is now choosing problems and verifying results.** An obvious one. The back of envelope calculations above show that you cannot brute force the Library of Babel today. We just do not have the money and compute.
3. **It is an exciting time to build.** AI gives us a much faster spacecraft, and almost the entire universe of ideas is still unexplored.

### Three Things I am Watching Closely

1. **Verification outside of math and code.** Recent breakthroughs have mostly been in theory and software because we can quickly check them without leaving the computer. Physical experiments are still slow and expensive, and lots of startups are working in that space. What's a sign when physical AI is solved? I think it is when a humanoid factory starts assembling humanoids, fully autonomously. And those humanoids construct new factories autonomously to build more humanoids.
2. **Chips, energy, and new architectures.** As shown above, the current setup is unlikely to get us to the theoretical maximum of knowledge -- the energy cost and money needed is just too high. I'm watching developments in energy, sample-efficient architecture (post-Transformer models?), and better chips.
3. **Where startups fit between building and deploying the frontier.** Deploying the frontier (the FDE playbook) is booming right now, while "building the frontier" often gets treated as something only giant labs with massive clusters can do. If the space of useful knowledge really is this large, though, no single lab can search all of it. Is there space for a small startup here? I'm exploring what other startups are doing on this front.

Feel free to reach out if you disagree, have thoughts or want to chat more. I will post edits to this post below as I learn more.
