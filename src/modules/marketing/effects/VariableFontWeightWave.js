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
      onWake: null,
      ...options
    };

    this.spans = [];
    this.charMetrics = [];
    this.measureEl = null;
    this.mouse = { localX: -9999, localY: -9999, inRange: false };
    this.waveState = {
      active: false,
      startTime: 0,
      duration: this.options.waveDuration,
      peakWeight: this.options.wavePeakWeight ?? this.options.maxWeight,
      spread: this.options.waveSpread
    };
    this.waveTimerId = null;
    this.destroyed = false;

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

  #getScale() {
    let ref = this.measureEl;
    if (ref == null || !ref.offsetWidth || !ref.offsetHeight) {
      return { x: 1, y: 1 };
    }
    let rect = ref.getBoundingClientRect();
    let sx = rect.width / ref.offsetWidth;
    let sy = rect.height / ref.offsetHeight;
    return {
      x: sx > 0.001 && Math.abs(sx - 1) > 0.01 ? sx : 1,
      y: sy > 0.001 && Math.abs(sy - 1) > 0.01 ? sy : 1
    };
  }

  init() {
    let { minWeight, axis, lockWidth, waveOnStart, waveDelay } = this.options;

    this.element.setAttribute("aria-label", this.text);
    this.element.innerHTML = "";

    let fragment = document.createDocumentFragment();
    let tokens = this.text.split(/(\s+)/);
    let widestWordLen = 0;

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

      if (token.length > widestWordLen) {
        widestWordLen = token.length;
        this.measureEl = wordWrap;
      }

      [...token].forEach((char) => {
        let span = document.createElement("span");
        span.textContent = char;
        span.style.display = "inline-block";
        span.style.fontVariationSettings = `"${axis}" ${minWeight}`;
        if (lockWidth) {
          span.style.textAlign = "center";
        }

        wordWrap.appendChild(span);
        this.spans.push(span);
        this.charMetrics.push({
          relX: 0,
          relY: 0,
          currentWeight: minWeight,
          targetWeight: minWeight,
          renderedWeightStr: minWeight.toFixed(1)
        });
      });

      fragment.appendChild(wordWrap);
    });

    this.element.appendChild(fragment);
    this.onResize();

    if (waveOnStart == true) {
      let scheduleWave = () => {
        if (this.destroyed) return;
        this.waveTimerId = window.setTimeout(() => {
          this.waveTimerId = null;
          if (this.destroyed) return;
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

  doWave({ duration, peakWeight, spread } = {}) {
    if (this.destroyed || this.spans.length < 1) return;
    let style = getComputedStyle(this.element);
    if (style.visibility === "hidden" || style.pointerEvents === "none") return;

    this.waveState.active = true;
    this.waveState.startTime = performance.now();
    this.waveState.duration = duration ?? this.options.waveDuration;
    this.waveState.peakWeight = peakWeight ?? this.options.wavePeakWeight ?? this.options.maxWeight;
    this.waveState.spread = spread ?? this.options.waveSpread;

    this.wake();
  }

  updatePointer(clientX, clientY) {
    if (this.destroyed || this.spans.length < 1) return;

    // Live viewport rect keeps sticky, scrolling, and unstuck headings in sync automatically
    let elRect = this.element.getBoundingClientRect();
    if (!elRect.width && !elRect.height) return;

    let margin = this.options.radius + this.options.wakePadding;
    let nearElement =
      clientX >= elRect.left - margin &&
      clientX <= elRect.right + margin &&
      clientY >= elRect.top - margin &&
      clientY <= elRect.bottom + margin;

    if (!nearElement) {
      if (this.mouse.inRange) {
        this.mouse.inRange = false;
        this.wake();
      }
      return;
    }

    // Only check visibility / pointer-events once the pointer is actually near this element
    let style = getComputedStyle(this.element);
    if (style.visibility === "hidden" || style.pointerEvents === "none") {
      if (this.mouse.inRange) {
        this.mouse.inRange = false;
        this.wake();
      }
      return;
    }

    this.mouse.localX = clientX - elRect.left;
    this.mouse.localY = clientY - elRect.top;
    this.mouse.inRange = true;
    this.wake();
  }

  clearPointer() {
    if (this.destroyed) return;
    if (this.mouse.inRange) {
      this.mouse.inRange = false;
      this.wake();
    }
  }

  onResize() {
    if (this.destroyed) return;

    let elRect = this.element.getBoundingClientRect();
    if (!elRect.width && !elRect.height) return;

    let scale = this.#getScale();
    let { maxWeight, axis, lockWidth, widthPadding } = this.options;

    if (lockWidth) {
      // Write pass -> Read pass -> Write pass (avoids layout thrashing)
      this.spans.forEach((span) => {
        span.style.width = "";
        span.style.fontVariationSettings = `"${axis}" ${maxWeight}`;
      });

      let widths = this.spans.map((span) => span.getBoundingClientRect().width / scale.x);

      this.spans.forEach((span, i) => {
        let formatted = this.charMetrics[i].currentWeight.toFixed(1);
        span.style.width = `${widths[i] + widthPadding}px`;
        span.style.fontVariationSettings = `"${axis}" ${formatted}`;
        this.charMetrics[i].renderedWeightStr = formatted;
      });

      elRect = this.element.getBoundingClientRect();
    }

    this.spans.forEach((span, i) => {
      let rect = span.getBoundingClientRect();
      this.charMetrics[i].relX = (rect.left - elRect.left + rect.width / 2) / scale.x;
      this.charMetrics[i].relY = (rect.top - elRect.top + rect.height / 2) / scale.y;
    });
  }

  wake() {
    if (this.destroyed) return;
    if (typeof this.options.onWake === "function") {
      this.options.onWake(this);
    }
  }

  animate(now = performance.now(), dtScale = 1) {
    if (this.destroyed) return false;

    let { minWeight, maxWeight, radius, smoothing, settleEpsilon } = this.options;
    let smoothFactor = 1 - Math.pow(1 - smoothing, dtScale);
    let count = this.charMetrics.length;
    let stillAnimating = false;

    let waveCenterIndex = -Infinity;
    if (this.waveState.active && count > 0) {
      let progress = (now - this.waveState.startTime) / this.waveState.duration;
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
        let distance = Math.hypot(this.mouse.localX - metric.relX, this.mouse.localY - metric.relY);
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

    this.items = new Set();
    this.activeItems = new Set();

    this.clientX = null;
    this.clientY = null;
    this.rafId = null;
    this.lastRAFTime = null;
    this.destroyed = false;

    this.pipeline.subscribe(id, "click_move", ({ event }) => {
      if (this.destroyed) return;
      if (typeof event?.clientX === "number" && typeof event?.clientY === "number") {
        this.pointerMove(event.clientX, event.clientY);
      }
    });
    this.pipeline.subscribe(id, "click_leave", ({ event } = {}) => {
      if (this.destroyed) return;
      if (!event || event.relatedTarget == null) {
        this.pointerLeave();
      }
    });
    this.pipeline.subscribe(id, "resize", () => {
      if (this.destroyed) return;
      this.resize();
    });
    this.pipeline.subscribe(id, "scroll", () => {
      if (this.destroyed) return;
      this.scroll();
    });

    if (document.fonts != null && document.fonts.ready != null) {
      document.fonts.ready.then(() => {
        if (this.destroyed) return;
        requestAnimationFrame(() => {
          if (this.destroyed) return;
          requestAnimationFrame(() => {
            if (this.destroyed) return;
            this.resize();
          });
        });
      });
    }
  }

  #tick = (now) => {
    if (this.destroyed) {
      this.rafId = null;
      this.lastRAFTime = null;
      return;
    }

    let dt = this.lastRAFTime == null ? 1 / 60 : Math.min(Math.max((now - this.lastRAFTime) / 1000, 0), 0.05);
    this.lastRAFTime = now;
    let dtScale = Math.min(Math.max(dt * 60, 0.1), 2.0);

    if (this.step(now, dtScale)) {
      this.rafId = requestAnimationFrame(this.#tick);
    } else {
      this.rafId = null;
      this.lastRAFTime = null;
    }
  };

  wakeItem(instance) {
    if (this.destroyed) return;
    this.activeItems.add(instance);

    if (this.externalLoop) {
      if (this.onWake != null) {
        this.onWake();
      }
      return;
    }

    if (this.rafId === null) {
      this.lastRAFTime = null;
      this.rafId = requestAnimationFrame(this.#tick);
    }
  }

  add(target, text, options = {}) {
    if (this.destroyed || target == null) return null;

    let instance = new VariableWeightWave(target, text, {
      ...options,
      onWake: (inst) => this.wakeItem(inst)
    });

    this.items.add(instance);
    return instance;
  }

  remove(instance) {
    if (instance == null) return;
    instance.destroyed = true;
    if (instance.waveTimerId !== null) {
      clearTimeout(instance.waveTimerId);
      instance.waveTimerId = null;
    }
    this.items.delete(instance);
    this.activeItems.delete(instance);

    if (this.activeItems.size === 0 && this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.lastRAFTime = null;
    }
  }

  step(now = performance.now(), dtScale = 1) {
    if (this.destroyed || this.activeItems.size === 0) return false;

    for (let item of this.activeItems) {
      if (!item.animate(now, dtScale)) {
        this.activeItems.delete(item);
      }
    }

    return this.activeItems.size > 0;
  }

  doWaveAll(waveOptions) {
    this.items.forEach((item) => item.doWave(waveOptions));
  }

  pointerMove(clientX, clientY) {
    this.clientX = clientX;
    this.clientY = clientY;
    this.items.forEach((item) => item.updatePointer(clientX, clientY));
  }

  pointerLeave() {
    this.clientX = null;
    this.clientY = null;
    this.items.forEach((item) => item.clearPointer());
  }

  resize() {
    this.items.forEach((item) => item.onResize());
  }

  scroll() {
    if (this.clientX === null || this.clientY === null) return;
    this.items.forEach((item) => item.updatePointer(this.clientX, this.clientY));
  }

  destroy() {
    this.destroyed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
      this.lastRAFTime = null;
    }
    for (let item of this.items) {
      item.destroyed = true;
      if (item.waveTimerId !== null) {
        clearTimeout(item.waveTimerId);
        item.waveTimerId = null;
      }
    }
    this.items.clear();
    this.activeItems.clear();
  }
}