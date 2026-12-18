class VariableWeightWave {
  constructor(target, text, options = {}) {
    if (target == null) {
      return;
    }

    this.element = target;

    this.text = text;
    this.options = {
      minWeight: 350,
      maxWeight: 800,
      radius: 120,
      wakePadding: 60,
      smoothing: 0.14,
      settleEpsilon: 0.2,
      axis: "wght",
      lockWidth: true,
      widthPadding: 0,
      waveOnStart: false,
      waveDelay: 1000,
      waveDuration: 2000,
      waveSpread: 5,
      wavePeakWeight: null,
      externalLoop: false,
      onWake: null,
      ...options
    };

    this.spans = [];
    this.charMetrics = [];
    this.bounds = { left: 0, right: 0, top: 0, bottom: 0 };
    this.mouse = { x: -9999, y: -9999, clientX: null, clientY: null, inRange: false };
    this.waveState = {
      active: false,
      startTime: 0,
      duration: this.options.waveDuration,
      peakWeight: this.options.wavePeakWeight ?? this.options.maxWeight,
      spread: this.options.waveSpread
    };
    this.isPaused = false;
    this.waveTimerId = null;
    this.rafId = null;
    this.lastRAFTime = null;

    this.init();
  }

  #setSpanWeight(i, weight) {
    let formatted = weight.toFixed(1);
    let metric = this.charMetrics[i];
    if (formatted !== metric.renderedWeightStr) {
      metric.renderedWeightStr = formatted;
      this.spans[i].style.fontVariationSettings = `"${this.options.axis}" ${formatted}`;
    }
  }

  init() {
    let {
      minWeight,
      maxWeight,
      axis,
      lockWidth,
      widthPadding,
      waveOnStart,
      waveDelay
    } = this.options;

    this.element.setAttribute("aria-label", this.text);
    this.element.innerHTML = "";

    let fragment = document.createDocumentFragment();
    let tokens = this.text.split(/(\s+)/);

    tokens.forEach((token) => {
      if (!token) return;

      if (/^\s+$/.test(token)) {
        fragment.appendChild(document.createTextNode(" "));
        return;
      }

      let wordWrap = document.createElement("span");
      wordWrap.style.display = "inline-block";
      wordWrap.style.whiteSpace = "nowrap";
      wordWrap.setAttribute("aria-hidden", "true");

      [...token].forEach((char) => {
        let span = document.createElement("span");
        span.textContent = char;
        span.style.display = "inline-block";

        if (lockWidth) {
          span.style.textAlign = "center";
          span.style.fontVariationSettings = `"${axis}" ${maxWeight}`;
        } else {
          span.style.fontVariationSettings = `"${axis}" ${minWeight}`;
        }

        wordWrap.appendChild(span);
        this.spans.push(span);
        this.charMetrics.push({
          x: 0,
          y: 0,
          currentWeight: minWeight,
          targetWeight: minWeight,
          renderedWeightStr: ""
        });
      });

      fragment.appendChild(wordWrap);
    });

    this.element.appendChild(fragment);

    if (lockWidth == true) {
      let widths = this.spans.map((span) => span.getBoundingClientRect().width);
      this.spans.forEach((span, i) => {
        span.style.width = `${widths[i] + widthPadding}px`;
        this.#setSpanWeight(i, minWeight);
      });
    } else {
      this.spans.forEach((_, i) => {
        this.charMetrics[i].renderedWeightStr = minWeight.toFixed(1);
      });
    }

    this.onResize();

    if (waveOnStart == true) {
      let scheduleWave = () => {
        this.waveTimerId = window.setTimeout(() => {
          this.doWave();
        }, waveDelay);
      };
      if (document.fonts != null && document.fonts.ready != null) {
        document.fonts.ready.then(scheduleWave);
      } else {
        scheduleWave();
      }
    }
  }

  setPaused(paused) {
    let next = Boolean(paused);
    if (next === this.isPaused) return;
    this.isPaused = next;

    if (this.isPaused) {
      this.mouse.inRange = false;
      this.waveState.active = false;
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
        this.lastRAFTime = null;
      }
      // Reset back to resting weight while hidden so letters never freeze mid-wave
      let minWeight = this.options.minWeight;
      for (let i = 0; i < this.charMetrics.length; i++) {
        this.charMetrics[i].currentWeight = minWeight;
        this.charMetrics[i].targetWeight = minWeight;
        this.#setSpanWeight(i, minWeight);
      }
    }
  }

  doWave({ duration, peakWeight, spread } = {}) {
    if (this.isPaused || this.spans.length < 1) {
      return;
    }

    this.waveState.active = true;
    this.waveState.startTime = performance.now();
    this.waveState.duration = duration ?? this.options.waveDuration;
    this.waveState.peakWeight = peakWeight ?? this.options.wavePeakWeight ?? this.options.maxWeight;
    this.waveState.spread = spread ?? this.options.waveSpread;

    this.wake();
  }

  onPointerMove(pageX, pageY, { fromScroll = false } = {}) {
    if (this.isPaused) return;

    let scrollX = window.scrollX || window.pageXOffset || 0;
    let scrollY = window.scrollY || window.pageYOffset || 0;

    this.mouse.x = pageX;
    this.mouse.y = pageY;

    if (fromScroll == false) {
      this.mouse.clientX = pageX - scrollX;
      this.mouse.clientY = pageY - scrollY;
    }

    if (!Number.isFinite(this.bounds.left) || !Number.isFinite(this.bounds.top)) {
      this.onResize();
    }

    let { radius, wakePadding } = this.options;
    let margin = radius + wakePadding;
    let nearElement =
      pageX >= this.bounds.left - margin &&
      pageX <= this.bounds.right + margin &&
      pageY >= this.bounds.top - margin &&
      pageY <= this.bounds.bottom + margin;

    if (nearElement) {
      this.mouse.inRange = true;
      this.wake();
    } else if (this.mouse.inRange) {
      this.mouse.inRange = false;
      this.wake();
    }
  }

  onPointerLeave() {
    this.mouse.clientX = null;
    this.mouse.clientY = null;
    if (this.mouse.inRange) {
      this.mouse.inRange = false;
      this.wake();
    }
  }

  onResize() {
    let {
      minWeight,
      maxWeight,
      axis,
      lockWidth,
      widthPadding
    } = this.options;

    if (lockWidth) {
      // Write pass -> Read pass -> Write pass (avoids alternating read/write layout thrash)
      this.spans.forEach((span) => {
        span.style.width = "";
        span.style.fontVariationSettings = `"${axis}" ${maxWeight}`;
      });

      let widths = this.spans.map((span) => span.getBoundingClientRect().width);

      this.spans.forEach((span, i) => {
        let formatted = this.charMetrics[i].currentWeight.toFixed(1);
        span.style.width = `${widths[i] + widthPadding}px`;
        span.style.fontVariationSettings = `"${axis}" ${formatted}`;
        this.charMetrics[i].renderedWeightStr = formatted;
      });
    }

    let scrollX = window.scrollX || window.pageXOffset || 0;
    let scrollY = window.scrollY || window.pageYOffset || 0;

    let minLeft = Infinity;
    let maxRight = -Infinity;
    let minTop = Infinity;
    let maxBottom = -Infinity;

    this.spans.forEach((span, i) => {
      let rect = span.getBoundingClientRect();
      let left = rect.left + scrollX;
      let right = rect.right + scrollX;
      let top = rect.top + scrollY;
      let bottom = rect.bottom + scrollY;

      this.charMetrics[i].x = left + rect.width / 2;
      this.charMetrics[i].y = top + rect.height / 2;

      if (left < minLeft) { minLeft = left; }
      if (right > maxRight) { maxRight = right; }
      if (top < minTop) { minTop = top; }
      if (bottom > maxBottom) { maxBottom = bottom; }
    });

    this.bounds = this.spans.length
      ? { left: minLeft, right: maxRight, top: minTop, bottom: maxBottom }
      : { left: 0, right: 0, top: 0, bottom: 0 };

    if (!lockWidth || this.charMetrics[0]?.currentWeight === minWeight) {
      this.spans.forEach((_, i) => {
        let w = lockWidth ? minWeight : this.charMetrics[i].currentWeight;
        this.#setSpanWeight(i, Number(w));
      });
    }
  }

  onScroll() {
    if (this.isPaused || this.mouse.clientX === null || this.mouse.clientY === null) {
      return;
    }
    let pageX = this.mouse.clientX + (window.scrollX || window.pageXOffset || 0);
    let pageY = this.mouse.clientY + (window.scrollY || window.pageYOffset || 0);
    this.onPointerMove(pageX, pageY, { fromScroll: true });
  }

  wake() {
    if (this.isPaused) return;

    if (this.options.externalLoop) {
      if (typeof this.options.onWake === "function") {
        this.options.onWake();
      }
      return;
    }

    if (this.rafId === null) {
      this.lastRAFTime = null;
      this.rafId = requestAnimationFrame((now) => this.animateStandalone(now));
    }
  }

  animateStandalone(now = performance.now()) {
    let dt = this.lastRAFTime == null ? 1 / 60 : Math.min(Math.max((now - this.lastRAFTime) / 1000, 0), 0.05);
    this.lastRAFTime = now;
    let dtScale = Math.min(Math.max(dt * 60, 0.1), 2.0);

    if (this.animate(now, dtScale)) {
      this.rafId = requestAnimationFrame((ts) => this.animateStandalone(ts));
    } else {
      this.rafId = null;
      this.lastRAFTime = null;
    }
  }

  animate(now = performance.now(), dtScale = 1) {
    if (this.isPaused) return false;

    let {
      minWeight,
      maxWeight,
      radius,
      smoothing,
      settleEpsilon
    } = this.options;
    let smoothFactor = 1 - Math.pow(1 - smoothing, dtScale);
    let count = this.charMetrics.length;
    let stillAnimating = false;

    let waveCenterIndex = -Infinity;
    if (this.waveState.active == true && count > 0) {
      let elapsed = now - this.waveState.startTime;
      let progress = elapsed / this.waveState.duration;

      if (progress >= 1) {
        this.waveState.active = false;
      } else {
        let spanReach = count - 1 + this.waveState.spread * 2;
        waveCenterIndex = progress * spanReach - this.waveState.spread;
        stillAnimating = true;
      }
    }

    for (let i = 0; i < count; i++) {
      let metric = this.charMetrics[i];
      let pointerWeight = minWeight;
      let waveWeight = minWeight;

      if (this.mouse.inRange) {
        let dx = this.mouse.x - metric.x;
        let dy = this.mouse.y - metric.y;
        let distance = Math.hypot(dx, dy);

        if (distance < radius) {
          let normalized = 1 - distance / radius;
          let ease = (1 - Math.cos(normalized * Math.PI)) / 2;
          pointerWeight = minWeight + (maxWeight - minWeight) * ease;
        }
      }

      if (this.waveState.active) {
        let distFromWave = Math.abs(i - waveCenterIndex);
        if (distFromWave < this.waveState.spread) {
          let normWave = 1 - distFromWave / this.waveState.spread;
          let waveEase = (1 - Math.cos(normWave * Math.PI)) / 2;
          waveWeight = minWeight + (this.waveState.peakWeight - minWeight) * waveEase;
        }
      }

      metric.targetWeight = Math.max(pointerWeight, waveWeight);

      let delta = metric.targetWeight - metric.currentWeight;
      if (Math.abs(delta) > settleEpsilon) {
        metric.currentWeight += delta * smoothFactor;
        stillAnimating = true;
      } else if (metric.currentWeight !== metric.targetWeight) {
        metric.currentWeight = metric.targetWeight;
      }

      this.#setSpanWeight(i, metric.currentWeight);
    }

    return stillAnimating || this.waveState.active;
  }
}

export class VariableFontWeightWave {
  constructor(id, pipeline, options = {}) {
    if (pipeline == null || typeof pipeline.subscribe != "function") {
      throw new Error("A pipeline with a subscribe() method is required.");
    }

    this.pipeline = pipeline;
    this.externalLoop = options.externalLoop ?? false;
    this.onWake = typeof options.onWake === "function" ? options.onWake : null;
    this.isPaused = false;
    this.items = new Set();

    this.pipeline.subscribe(id, "click_move", ({ event }) => {
      this.pointerMove(event.pageX, event.pageY);
    });
    this.pipeline.subscribe(id, "click_leave", () => {
      this.pointerLeave();
    });
    this.pipeline.subscribe(id, "resize", () => {
      this.resize();
    });
    this.pipeline.subscribe(id, "scroll", () => {
      this.scroll();
    });

    if (document.fonts != null && document.fonts.ready != null) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            this.resize();
          });
        });
      });
    }
  }

  add(target, text, options = {}) {
    let instance = new VariableWeightWave(target, text, {
      externalLoop: this.externalLoop,
      onWake: this.onWake,
      ...options
    });
    instance.setPaused(this.isPaused);
    this.items.add(instance);
    return instance;
  }

  remove(instance) {
    if (instance.waveTimerId !== null) {
      clearTimeout(instance.waveTimerId);
      instance.waveTimerId = null;
    }
    if (instance.rafId !== null) {
      cancelAnimationFrame(instance.rafId);
      instance.rafId = null;
    }
    this.items.delete(instance);
  }

  setPaused(paused) {
    this.isPaused = Boolean(paused);
    this.items.forEach((item) => item.setPaused(this.isPaused));
  }

  step(now = performance.now(), dtScale = 1) {
    if (this.isPaused) return false;
    let anyActive = false;
    this.items.forEach((item) => {
      if (item.animate(now, dtScale)) {
        anyActive = true;
      }
    });
    return anyActive;
  }

  doWaveAll(waveOptions) {
    if (this.isPaused) return;
    this.items.forEach((item) => item.doWave(waveOptions));
  }

  pointerMove(pageX, pageY) {
    if (this.isPaused) return;
    this.items.forEach((item) => item.onPointerMove(pageX, pageY));
  }

  pointerLeave() {
    this.items.forEach((item) => item.onPointerLeave());
  }

  resize() {
    this.items.forEach((item) => item.onResize());
  }

  scroll() {
    if (this.isPaused) return;
    this.items.forEach((item) => item.onScroll());
  }
}